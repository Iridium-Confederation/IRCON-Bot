FROM alpine:latest

RUN apk update && apk upgrade --no-cache && apk add --no-cache iptables

COPY docker/production/egress-firewall/start.sh /usr/local/bin/egress-firewall
RUN chmod 0555 /usr/local/bin/egress-firewall

HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
    CMD ["/usr/local/bin/egress-firewall", "check"]

CMD ["/usr/local/bin/egress-firewall", "start"]
