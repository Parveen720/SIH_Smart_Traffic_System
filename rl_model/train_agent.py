from traffic_env import TrafficEnv
from stable_baselines3 import PPO
import sys
import numpy as np

env = TrafficEnv(sumo_cfg="sumo_files/intersection.sumocfg", use_gui=True)
model = PPO("MlpPolicy", env, verbose=1, tensorboard_log="./ppo_traffic_tensorboard/")
# model.learn(total_timesteps=100000)
observation, info = env.reset()

for _ in range(200):
    action = model.predict(observation) [0]
    observation, reward, terminated, truncated, info = env.step(action)
    print(f"Observation: {observation}, Reward: {reward}, Terminated: {terminated}, Truncated: {truncated}, Info: {info}")
    if terminated or truncated:
        print("TATA BYE BYE GAYA")
        sys.exit()