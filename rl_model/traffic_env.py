import gymnasium as gym
from gymnasium import spaces
import numpy as np
import traci

class TrafficEnv(gym.Env):
    def __init__(self, sumo_cfg = "sumo_files/intersection.sumocfg", use_gui = False):
        """ Saare variables or parameters ko initialize karo """
        super().__init__()
        # spaces
        self.action_space = spaces.Discrete(2)
        self.observation_space = spaces.Box(low=0, high=50, shape=(4,), dtype=np.float32)
        # parameters
        self.min_switch_time = 15
        self.current_phase = 0
        self.max_steps = 180
        self.step_count = 0
        # sumo
        self.sumo_cfg = sumo_cfg
        self.use_gui = use_gui
        self.traffic_light_id = "clusterJ23_J24_J25_J26" # traffic light ki ID
        self.edges = ["E7", "-E9", "-E7", "E9"] # edges/roads ki ID
        self.phases = {
            0: "GGGgrrrrGGGgrrrr", # phase 0: North-South green East-West red
            1: "yyyyrrrryyyyrrrr", # phase 1: North-South yellow East-West red
            2: "rrrrGGGgrrrrGGGg", # phase 2: North-South red East-West green
            3: "rrrryyyyrrrryyyy"  # phase 3: North-South red East-West yellow
        }
    def reset(self):
        """ Enviornement ko reset karo or sumo ko restart karo or phase ko initial state pe set karo """

        if traci.isLoaded():
            traci.close()

        self.current_phase = 0
        sumo_binary = "sumo-gui" if self.use_gui else "sumo"
        sumo_cmd = [sumo_binary, "-c", self.sumo_cfg, "--delay", "80", "--quit-on-end", "--start"]

        traci.start(sumo_cmd)
        traci.trafficlight.setPhase(self.traffic_light_id, self.current_phase)
        return self._get_observation(), {}

    def _get_observation(self):
        """ Har edge pe vehicles ki ginti return karo """
        obs = []
        for edge in self.edges:
            count = traci.edge.getLastStepVehicleNumber(edge)
            obs.append(count if count <= 50 else 50) # har edge pe kitne vehicles hain
        return np.array(obs, dtype=np.float32)
    
    def step(self, action):
        """ Action perform karo or next state, reward, terminated, truncated, info return karo """
        action = action * 2 # action ko phase me convert karo (0 -> 0, 1 -> 2)
        if self.current_phase != action: # agar action current phase se alag hai to phase switch karo
            yellow_phase = (self.current_phase + 1) % 4
            traci.trafficlight.setPhase(self.traffic_light_id, yellow_phase)
            for _ in range(5):
                traci.simulationStep() # 5 sec ke liye yellow phase
            self.current_phase = action
            traci.trafficlight.setPhase(self.traffic_light_id, self.current_phase)
            for _ in range(self.min_switch_time):
                traci.simulationStep()

        observation = self._get_observation()
        reward = self._calculate_reward()
        terminated = False
        truncated = traci.simulation.getMinExpectedNumber() <= 0
        info = {"waiting_time": traci.vehicle.getAccumulatedWaitingTime(veh_id) for veh_id in traci.vehicle.getIDList()}
        self.step_count += 1
        if self.step_count >= self.max_steps:
            terminated = True
        return observation, reward, terminated, truncated, info

    def _calculate_reward(self):
        """ Average waiting time ke basis pe reward calculate karo """
        total_wait_time = 0
        vehicles = traci.vehicle.getIDList()
        for veh_id in vehicles:
            total_wait_time += traci.vehicle.getAccumulatedWaitingTime(veh_id)
        
        reward = -(total_wait_time/len(vehicles)) if vehicles else 0
        return reward
    
    def render(self, mode='human'):
        if mode == 'human':
            print("--------------------------------")
            print(f"Current Phase: {self.current_phase}")
            print(f"Lane Vehicle Counts: {self._get_observation()}")
            print("--------------------------------")

    def close(self):
        if traci.isLoaded():
            traci.close()
        