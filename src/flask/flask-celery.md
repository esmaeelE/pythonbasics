# Background Tasks with Celery

*Run long-running jobs asynchronously with Celery and Redis.*

---

## Learning Objectives

After this chapter, you will be able to:
- Set up Celery with Redis as broker
- Define and call background tasks
- Monitor tasks with Flower
- Trigger tasks from Flask routes

**Prerequisites:** [Flask REST API](./flask-rest-api.md), [Modern Python](../python-basics/modern-python.md)

---

## Setup

```bash
pip install celery redis
# Install Redis server separately (or use Docker)
```

```python
# celery_app.py
from celery import Celery

celery = Celery(
    "tasks",
    broker="redis://localhost:6379/0",
    backend="redis://localhost:6379/0",
)

@celery.task
def send_email(recipient: str, body: str) -> str:
    import time
    time.sleep(5)
    return f"Sent to {recipient}"
```

## Calling tasks

```python
# Fire-and-forget
send_email.delay("user@example.com", "Hello!")

# With result
result = send_email.delay("user@example.com", "Hi")
print(result.get(timeout=10))
```

## Integrate with Flask

```python
from flask import Flask, jsonify
from celery_app import celery, send_email

app = Flask(__name__)

@app.route("/notify", methods=["POST"])
def notify():
    task = send_email.delay("user@example.com", "Hello")
    return jsonify({"task_id": task.id}), 202
```

## Monitoring with Flower

```bash
pip install flower
celery -A celery_app flower
```

## Run workers

```bash
celery -A celery_app worker --loglevel=info
```

## Best Practices

- Use for slow work (emails, reports, ML inference)
- Return task IDs so clients can poll status
- Handle retries with `autoretry_for`
- Don't block requests — return 202 Accepted immediately

## Exercises

### Exercise 1: Email Sender Task

Create a Celery task that sends an email with retry logic:

<details>
<summary>Solution</summary>

```python
from celery import Celery
from celery.utils.log import get_task_logger

celery = Celery("tasks", broker="redis://localhost:6379/0")
logger = get_task_logger(__name__)

@celery.task(
    bind=True,
    autoretry_for=(Exception,),
    retry_backoff=True,
    retry_kwargs={"max_retries": 3},
)
def send_email(self, recipient, subject, body):
    try:
        # Simulate email sending
        logger.info(f"Sending email to {recipient}")
        import time
        time.sleep(2)  # Simulate delay
        logger.info(f"Email sent to {recipient}")
        return {"status": "sent", "recipient": recipient}
    except Exception as exc:
        logger.error(f"Failed to send email: {exc}")
        raise self.retry(exc=exc)
```

```python
# Usage in Flask
@app.route("/send-welcome", methods=["POST"])
def send_welcome():
    task = send_email.delay("user@example.com", "Welcome!", "Hello there!")
    return jsonify({"task_id": task.id, "status": "queued"}), 202

@app.route("/task-status/<task_id>")
def task_status(task_id):
    result = celery.AsyncResult(task_id)
    return jsonify({
        "task_id": task_id,
        "status": result.state,
        "result": result.result if result.ready() else None,
    })
```

</details>

### Exercise 2: Periodic Tasks

Set up a periodic task that runs every hour:

<details>
<summary>Solution</summary>

```python
from celery import Celery
from celery.schedules import crontab

celery = Celery("tasks", broker="redis://localhost:6379/0")

celery.conf.beat_schedule = {
    "cleanup-every-hour": {
        "task": "tasks.cleanup_old_records",
        "schedule": crontab(minute=0),  # Every hour
    },
    "daily-report": {
        "task": "tasks.generate_report",
        "schedule": crontab(hour=8, minute=0),  # Every day at 8 AM
    },
}

@celery.task
def cleanup_old_records():
    # Delete records older than 30 days
    print("Cleaning up old records...")
    return "Cleanup complete"

@celery.task
def generate_report():
    # Generate daily report
    print("Generating daily report...")
    return "Report generated"
```

```bash
# Run beat scheduler
celery -A tasks beat --loglevel=info

# Run worker
celery -A tasks worker --loglevel=info
```

</details>

## Next Steps

- [Flask REST API](./flask-rest-api.md) — API endpoints
- [Deployment](./deploy-flask-app.md) — Run workers in prod
- [Production Config](./flask-environment-production.md) — Settings