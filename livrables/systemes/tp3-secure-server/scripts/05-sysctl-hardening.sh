#!/bin/bash
set -e
cp configuration/99-security.conf /etc/sysctl.d/99-security.conf
sysctl --system
sysctl -a | grep -E 'ip_forward|accept_redirects|send_redirects|icmp_echo_ignore|tcp_syncookies'
