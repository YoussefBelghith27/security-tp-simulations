#!/bin/bash
set -e
cp configuration/jail.local /etc/fail2ban/jail.local
systemctl restart fail2ban
fail2ban-client status sshd
