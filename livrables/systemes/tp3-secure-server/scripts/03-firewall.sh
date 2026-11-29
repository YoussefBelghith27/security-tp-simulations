#!/bin/bash
set -e
ufw default deny incoming
ufw default allow outgoing
ufw allow from 192.168.10.0/24 to any port 2222 proto tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
ufw status verbose
