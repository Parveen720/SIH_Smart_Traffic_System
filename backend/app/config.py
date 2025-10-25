import os

class config:
    FLASK_ENV = os.getenv("FLASK_ENV", "development")
    DEBUG = os.getenv("DEBUG") == "True"
    REDIS_HOST = os.getenv("REDIS_HOST")
    REDIS_PORT = os.getenv("REDIS_PORT")
    REDIS_PASS = os.getenv("REDIS_PASS")
    REDIS_SSL = os.getenv("REDIS_SSL") == "True"
    INFLUXDB_TOKEN = os.getenv("INFLUXDB_TOKEN")
    INFLUX_ORG = os.getenv("INFLUX_ORG")
    INFLUX_HOST = os.getenv("INFLUX_HOST")
    POSTGRES_HOST = os.getenv("POSTGRES_HOST")