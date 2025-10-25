from flask import Flask
from flask_cors import CORS
import redis
import psycopg2
from influxdb_client_3 import InfluxDBClient3
from .config import config

from .blueprints.main import main as main_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(config)
    CORS(app)

    app.redis = redis.Redis(
        host=app.config["REDIS_HOST"],
        port=app.config["REDIS_PORT"],
        password=app.config["REDIS_PASS"],
        ssl=app.config['REDIS_SSL']
    )

    app.influx = InfluxDBClient3(
        org=app.config["INFLUX_ORG"],
        token=app.config["INFLUXDB_TOKEN"],
        host=app.config["INFLUX_HOST"],
    )

    app.postgres = psycopg2.connect(app.config["POSTGRES_HOST"])

    app.register_blueprint(main_bp)

    return app




