import gymnasium as gym
from gymnasium import spaces
import numpy as np
import traci

class TrafficEnv(gym.Env):
    def __init__(self, sumo_cfg = "sumo_files/intersection.sumocfg", use_gui = False):
        """ Saare variables or parameters ko initialize karo """
        super().__init__()
        # spaces
        self.action_space = spaces.Discrete(4) # 0,2,4,6
        self.observation_space = spaces.Box(low=0, high=50, shape=(10,), dtype=np.float32)
        # parameters
        self.min_switch_time = 15
        self.current_phase = 0
        self.current_phase_duration = 0
        self.max_steps = 180
        self.step_count = 0
        # sumo
        self.sumo_cfg = sumo_cfg
        self.use_gui = use_gui
        self.traffic_light_id = "clusterJ23_J24_J25_J26" # traffic light ki ID
        self.edges = ["E7", "-E9", "-E7", "E9"] # edges/roads ki ID
        self.phases = {
            0: "rrrrgGGgrrrrrrrr", 
            1: "rrrryyyyrrrrrrrr", 
            2: "gGGgrrrrrrrrrrrr", 
            3: "yyyyrrrrrrrrrrrr", 
            4: "rrrrrrrrgGGgrrrr",
            5: "rrrrrrrryyyyrrrr",
            6: "rrrrrrrrrrrrgGGg",
            7: "rrrrrrrrrrrryyyy"   
        }
        self.neighbors = {
            "J20" : ["-E6","-E10","E8"],
            "J17" : ["-E13","E12","-E11"],
            "J21" : ["-E3","-E4","-E5"],
            "J1" : ["-E1","-E2","-E0"]
        }
    def reset(self,seed = None, options = None):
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

        for neighbor, neighbor_edges in self.neighbors.items():
            total_count = sum(traci.edge.getLastStepVehicleNumber(edge) for edge in neighbor_edges)
            obs.append(total_count if total_count <= 50 else 50) # har neighbor ke edges pe kitne vehicles hain
        
        obs.append(self.current_phase) # current phase ko bhi observation me include karo
        obs.append(self.current_phase_duration) # current phase duration ko bhi observation me include karo
        
        return np.array(obs, dtype=np.float32)
    
    def step(self, action):
        """ Action perform karo or next state, reward, terminated, truncated, info return karo """
        action = action * 2 # action ko phase me convert karo (0 -> 0, 1 -> 2)
        if self.current_phase != action: # agar action current phase se alag hai to phase switch karo
            yellow_phase = (self.current_phase + 1)
            traci.trafficlight.setPhase(self.traffic_light_id, yellow_phase)
            for _ in range(5):
                traci.simulationStep() # 5 sec ke liye yellow phase
            self.current_phase = action
            self.current_phase_duration = 0
            traci.trafficlight.setPhase(self.traffic_light_id, self.current_phase)

        for _ in range(self.min_switch_time):
            self.current_phase_duration += 1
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
        