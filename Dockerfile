# PeakSpin web stranica (produkcija): statični export, služi ga mali Caddy u kontejneru.
# NEXT_PUBLIC_API_URL (adresa backenda za kontakt formu i brojanje posjeta) ulazi u build.
FROM node:22-bookworm-slim AS build
RUN corepack enable
WORKDIR /app
COPY . .
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN pnpm install --frozen-lockfile && pnpm build

FROM caddy:2-alpine
COPY --from=build /app/out /srv
EXPOSE 80
CMD ["caddy", "file-server", "--root", "/srv", "--listen", ":80"]
