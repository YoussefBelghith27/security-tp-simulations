#!/bin/bash
# Mises à jour et paquets de sécurité
set -e
apt update && apt -y upgrade
apt -y install unattended-upgrades apt-config-auto-update openssh-server ufw fail2ban lynis apparmor-utils
adduser --gecos "" etudiant
usermod -aG sudo etudiant
cat /etc/os-release > ~/preuves/version-systeme.txt 2>/dev/null || true
