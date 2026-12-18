FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
# 執行時只使用 Node.js 內建模組，不需要安裝外部套件。
COPY --chown=node:node index.js build.js *.html ./
COPY --chown=node:node assets/ assets/
COPY --chown=node:node css/ css/
COPY --chown=node:node js/ js/
USER node
EXPOSE 10000
CMD ["node", "index.js"]
