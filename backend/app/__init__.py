from flask import Flask, app
import redis
import threading
from influxdb_client_3 import InfluxDBClient3
from .config import config
from app.extensions import db, jwt, migrate, cors, socketio
from .blueprints.intersections.routes import redis_listener

from .blueprints.main import main as main_bp
from .blueprints.auth import auth as auth_bp
from .blueprints.admin import admin as admin_bp
from .blueprints.intersections import intersections as intersections_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(config)

    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(app,supports_credentials=True,origins=["http://localhost:3000"])
    socketio.init_app(app)

    from . import models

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

    threading.Thread(target=redis_listener, args=(app,), daemon=True).start()

    app.register_blueprint(main_bp, url_prefix="/api")
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(admin_bp, url_prefix="/api/admin")
    app.register_blueprint(intersections_bp, url_prefix="/api/intersections")

    return app



if __name__ == "__main__":
    app = create_app()
    socketio.run(app, host="0.0.0.0", port=5000, debug=True)
