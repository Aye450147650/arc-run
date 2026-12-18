FROM node:22-alpine
WORKDIR /app
COPY relay.mjs .
RUN mkdir -p /data && chown node:node /data
ENV ARC_RELAY_ONLY=1 ARC_PORT=3000 ARC_WEEKLY_FILE=/data/weekly.json
USER node
EXPOSE 3000
CMD ["node","relay.mjs","--lan"]
