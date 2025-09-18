from traffic_env import TrafficEnv
import sys
import numpy as np

env = TrafficEnv(sumo_cfg="sumo_files/intersection.sumocfg", use_gui=True)

observation, info = env.reset()

for _ in range(200):
    if np.random.rand() < 0.1:
        action = 0
    else:
        action = 1
    observation, reward, terminated, truncated, info = env.step(action)
    print(f"Observation: {observation}, Reward: {reward}, Terminated: {terminated}, Truncated: {truncated}, Info: {info}")
    if terminated or truncated:
        print("TATA BYE BYE GAYA")
        sys.exit()