#!/bin/bash
# Configuration SSH dédiée (à lancer APRÈS avoir copié la clé publique)
set -e
cp configuration/99-security-ssh.conf /etc/ssh/sshd_config.d/99-security.conf
sshd -t
systemctl daemon-reload
systemctl restart ssh
ss -lntp | grep 2222
