# SIH_Smart_Traffic_System

An AI-powered smart traffic signal system that detects vehicles and adapts signal timing dynamically to reduce waiting times, improve traffic flow, and lower emissions.

## Table of contents

- [Project overview](#project-overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Repository structure](#repository-structure)
- [Quickstart](#quickstart)
	- [Run with Docker (recommended)](#run-with-docker-recommended)
- [rl_model — training the RL agent](#rl_model---training-the-rl-agent)
- [yolo_model — training/fine-tuning detector](#yolo_model---trainingfine-tuning-detector)
- [Usage / Examples](#usage--examples)
- [How to commit & PR guidelines](#how-to-commit--pr-guidelines)
- [Contributing & coding style](#contributing--coding-style)
- [Troubleshooting](#troubleshooting)
- [License & contact](#license--contact)

## Project overview

This repository contains components for a smart traffic light system implemented as separate modules:

- `backend/` — Flask backend and APIs (server, endpoints, docker config).
- `rl_model/` — Reinforcement Learning environment and agent training for adaptive signal timing (SUMO-based environment).
- `yolo_model/` — YOLO-based vehicle detector code and model weights.
- `frontend/` — React based dashboard for live monitoring.

The system uses camera input to detect vehicles, and an RL controller to adapt signal timing. The backend exposes APIs and web endpoints for integration and visualization to the frontend.

## Features

- Vehicle detection using fine-tuned YOLO based model.
- Reinforcement-learning-based signal timing using a SUMO environment.
- Flask backend with endpoints and Docker support for easy deployment.

## Tech stack

- Python 3.12+
- Flask 
- React
- YOLO, openCV 
- SUMO, Gymnasium, Stable-Baselines3
- Redis, InfluxDB
- Docker & docker-compose

Refer to the `requirements.txt` files inside each module for precise package versions.

## Repository structure

Top-level layout (most important files/folders):

- `backend/` — Flask service
	- `.env` — environment variables used by backend (not committed)
	- `docker-compose.yml`, `Dockerfile` — containerization for the backend
	- `requirements.txt` — Python dependencies for backend
	- `app/` — Flask app package
		- `__init__.py`, `config.py` — app factory and configuration
		- `blueprints/main/routes.py` — example routes / API endpoints

- `rl_model/` — Reinforcement Learning code
	- `requirements.txt` — RL-specific dependencies
	- `traffic_env.py` — SUMO-based environment wrapper
	- `train_agent.py` — training script for the RL agent
	- `sumo_files/` — SUMO config/net/routes used for simulation

- `yolo_model/` — YOLO detector and training
	- `requirements.txt` — detector deps
	- `train.py` — training script for YOLO
	- `cars.py` — detection / demo helper
- `frontend/` — Frontend related files
- `README.md` — this file
- `requirements.txt` — cummulative dependencies of python based modules

## Quickstart

Two common ways to run the backend: with Docker (fast, reproducible) or locally with a virtual environment (development).

### Run with Docker (recommended)

This project includes `backend/docker-compose.yml` and `backend/Dockerfile`. Using docker-compose will build and run the Flask backend with its environment.

Open PowerShell in the repo root and run:

```powershell
cd .\backend
docker compose build
docker compose up
```

After startup, the backend API should be available at http://localhost:5000 (or another port if configured in `docker-compose.yml` / `.env`). Check logs for the exact bind address.

To stop and remove containers:

```powershell
docker compose down
```

## rl_model — training the RL agent

The RL agent uses a SUMO-backed environment. SUMO (Simulation of Urban Mobility) is required and must be installed separately (not a pip package).

Basic steps to train:

```powershell
cd .\rl_model
pip install -r requirements.txt
# Ensure SUMO is installed and SUMO_HOME is set in environment
python train_agent.py
```

Notes:
- Check `rl_model/traffic_env.py` for SUMO configuration and paths to `sumo` or `sumo-gui` binaries.
- SUMO is available at https://www.eclipse.org/sumo/ — follow OS-specific install instructions.

## yolo_model — training / detector

Train or run detection with the contents of `yolo_model/`:

```powershell
cd .\yolo_model
pip install -r requirements.txt
python train.py   # or adapt command for the specific YOLO training script
# Example usage for detection (if provided):
python cars.py --source path\to\video_or_image
```

## Usage / Examples

- Backend API examples: open `backend/app/blueprints/main/routes.py` to find available endpoints. Use curl or a browser to call them.

Example curl (PowerShell):

```powershell
curl http://localhost:5000/api/health
```

- YOLO detection: use `yolo_model/cars.py` to run detection on a video or camera feed.
- RL training: run `rl_model/train_agent.py` and monitor logs or tensorboard (if enabled).

## How to commit & PR guidelines

Follow these simple conventions to keep history clean and PRs reviewable.

1. Branch naming

- `main` — For fully tested features (DO NOT DIRECTLY COMMIT TO THIS).
- `backend` — For backend development.
- `frontend` — For frontend development.
- `RL` — For the RL Model.
- `Yolo` — For the yolo model.

2. Commit message format (conventional-ish)

Use a short header and an optional body. Example:

```
feat(backend): add health-check endpoint

Add a simple /api/health endpoint used by the load balancer and health checks.
```

3. Workflow

- Stage changes: `git add .` (or specific files)
- Commit: `git commit -m "feat(scope): short description"`
- Push: `git push -u origin {your branch}`


## Contributing & coding style

- Keep functions small and focused.
- Add or update tests for new behavior where feasible.
- Follow DRY (Do-Not-Repeat-Yourself).
