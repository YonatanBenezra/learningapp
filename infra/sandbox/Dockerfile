FROM python:3.12-slim-bookworm

RUN useradd --create-home --uid 1000 sandbox \
  && mkdir /workspace \
  && chown sandbox:sandbox /workspace

COPY python /opt/ai-warss
RUN chown -R root:root /opt/ai-warss && chmod -R a+rX /opt/ai-warss

ENV PYTHONPATH=/opt/ai-warss

USER sandbox
WORKDIR /workspace

# Default command overridden by the runner (python -u /workspace/main.py).
CMD ["python", "-u", "/workspace/main.py"]
