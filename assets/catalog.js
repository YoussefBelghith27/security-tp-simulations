window.CATALOG = {
 "parts": [
  {
   "key": "sys",
   "name": "Sécurité des systèmes",
   "tag": "SYS",
   "lead": "Sept travaux pratiques, du routeur Cisco durci au VPN IPsec, en passant par l'audit Nmap/Nessus, le serveur Ubuntu durci, la PKI OpenSSL et l'annuaire OpenLDAP. Chaque simulation vous fait taper les commandes dans la console, le terminal Kali, le serveur Ubuntu ou PowerShell, et chaque compte rendu détaille la configuration, les vérifications et les réponses aux questions.",
   "groups": [
    {
     "key": "sys-acces",
     "name": "Équipement réseau durci",
     "desc": "Contrôler les accès d'administration, protéger le routage et tracer les événements d'un routeur."
    },
    {
     "key": "sys-audit",
     "name": "Audit et durcissement d'un serveur",
     "desc": "Découvrir les services exposés et les vulnérabilités, puis réduire la surface d'attaque d'un serveur Linux."
    },
    {
     "key": "sys-pki",
     "name": "PKI et annuaire OpenLDAP",
     "desc": "Émettre des certificats X.509, structurer un annuaire et authentifier les services par certificat."
    },
    {
     "key": "sys-vpn",
     "name": "VPN IPsec site à site",
     "desc": "Chiffrer le trafic entre deux sites, avec ou sans NAT sur le chemin."
    }
   ],
   "count": 7,
   "slides": 380
  },
  {
   "key": "net",
   "name": "Sécurité des réseaux",
   "tag": "RES",
   "lead": "Six travaux pratiques sous Packet Tracer : authentification centralisée RADIUS, contrôle d'accès 802.1X, haute disponibilité HSRP, listes de contrôle d'accès, IPS et pare-feu ASA. Chaque simulation vous fait taper les commandes IOS et ASA, remplir les écrans du serveur AAA et du WLC, puis tester depuis les postes ; chaque compte rendu détaille la configuration, les tests et les réponses aux questions.",
   "groups": [
    {
     "key": "net-auth",
     "name": "Authentification centralisée",
     "desc": "Un seul serveur RADIUS pour les administrateurs, puis pour l'accès des postes au réseau."
    },
    {
     "key": "net-ha",
     "name": "Haute disponibilité",
     "desc": "Garder la passerelle par défaut joignable quand un routeur tombe."
    },
    {
     "key": "net-filtre",
     "name": "Filtrage, prévention et pare-feu",
     "desc": "Autoriser ou bloquer les flux : ACL sans état, IPS à signatures, pare-feu à zones et NAT."
    }
   ],
   "count": 6,
   "slides": 255
  }
 ],
 "links": [
  [
   "tp1-secure-router",
   "tp2-scan-vuln"
  ],
  [
   "tp2-scan-vuln",
   "tp3-secure-server"
  ],
  [
   "tp1-secure-router",
   "tp9-vpn-ipsec"
  ],
  [
   "tp3-secure-server",
   "tp82-openldap"
  ],
  [
   "tp81-pki",
   "tp82-openldap"
  ],
  [
   "tp82-openldap",
   "tp83-pki-ldap"
  ],
  [
   "tp81-pki",
   "tp83-pki-ldap"
  ],
  [
   "tp9-vpn-ipsec",
   "tp81-pki"
  ],
  [
   "tp2-radius",
   "tp3-8021x"
  ],
  [
   "tp3-8021x",
   "tp4-hsrp"
  ],
  [
   "tp2-radius",
   "tp5-acl"
  ],
  [
   "tp4-hsrp",
   "tp6-ips"
  ],
  [
   "tp5-acl",
   "tp6-ips"
  ],
  [
   "tp5-acl",
   "tp7-asa"
  ],
  [
   "tp6-ips",
   "tp7-asa"
  ],
  [
   "tp3-secure-server",
   "tp2-radius"
  ],
  [
   "tp9-vpn-ipsec",
   "tp5-acl"
  ]
 ],
 "tps": [
  {
   "id": "tp1-secure-router",
   "group": "sys-acces",
   "num": "TP1 · Systèmes",
   "title": "Sécuriser un routeur Cisco",
   "desc": "AAA local, sessions console et VTY protégées, login block-for, OSPF passif et authentifié en MD5, services inutiles désactivés, sauvegarde TFTP, SSH v2 avec clés RSA, NTP et Syslog.",
   "cmds": [
    "aaa authentication login LOCAL_AUTH local",
    "ip ospf authentication message-digest"
   ],
   "cr": "cr/systemes/CR_TP1_Securiser_un_routeur.pdf",
   "approj": "activepresenter/systemes/TP1_Secure_Router_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    70,
    90
   ],
   "short": "Routeur durci",
   "slides": 53,
   "commands": 36,
   "clicks": 0,
   "size_kb": 1579,
   "part": "sys"
  },
  {
   "id": "tp2-scan-vuln",
   "group": "sys-audit",
   "num": "TP2 · Systèmes",
   "title": "Scan, reconnaissance et analyse des vulnérabilités",
   "desc": "Découverte d'hôte, scans TCP Connect, SYN et UDP, détection des versions et scan global Nmap, puis scan Nessus Essentials de Metasploitable 2, analyse de deux vulnérabilités, corrélation et remédiation.",
   "cmds": [
    "nmap -sS 192.168.10.20",
    "nmap -sV -p 22 192.168.10.20"
   ],
   "cr": "cr/systemes/CR_TP2_Scan_et_vulnerabilites.pdf",
   "approj": "activepresenter/systemes/TP2_Scan_Vulnerabilites_Simulation.approj",
   "real": false,
   "tool": "Kali Linux + Nessus",
   "pos": [
    200,
    70
   ],
   "short": "Nmap et Nessus",
   "slides": 50,
   "commands": 27,
   "clicks": 5,
   "size_kb": 1451,
   "part": "sys"
  },
  {
   "id": "tp3-secure-server",
   "group": "sys-audit",
   "num": "TP3 · Systèmes",
   "title": "Sécurisation d'un serveur Linux Ubuntu",
   "desc": "Mises à jour automatiques, compte sudo, SSH par clé Ed25519 sur le port 2222, pare-feu UFW, Fail2Ban, réduction des services, AppArmor, audit Lynis, journaux, durcissement sysctl et test avant/après.",
   "cmds": [
    "sudo ufw default deny incoming",
    "sudo fail2ban-client status sshd"
   ],
   "cr": "cr/systemes/CR_TP3_Securisation_serveur_Ubuntu.pdf",
   "approj": "activepresenter/systemes/TP3_Secure_Server_Simulation.approj",
   "real": false,
   "tool": "Ubuntu Server 24.04 + Kali",
   "pos": [
    310,
    120
   ],
   "short": "Ubuntu durci",
   "slides": 94,
   "commands": 65,
   "clicks": 0,
   "size_kb": 2850,
   "part": "sys"
  },
  {
   "id": "tp81-pki",
   "group": "sys-pki",
   "num": "TP8.1 · Systèmes",
   "title": "Infrastructure à clés publiques (PKI) avec OpenSSL",
   "desc": "PKI hiérarchique à deux niveaux sur srv1.isetn.lan : CA racine ISETN Root CA, CA intermédiaire, certificat X.509v3 de l'étudiant, CRL, puis validation de la chaîne de confiance sous Windows.",
   "cmds": [
    "openssl ca -extensions v3_intermediate_ca",
    "openssl verify -CAfile ca-chain.cert.pem"
   ],
   "cr": "cr/systemes/CR_TP8-1_PKI_OpenSSL.pdf",
   "approj": "activepresenter/systemes/TP8-1_PKI_Simulation.approj",
   "real": false,
   "tool": "Ubuntu 24.04 + Windows 11",
   "pos": [
    150,
    318
   ],
   "short": "PKI OpenSSL",
   "slides": 40,
   "commands": 23,
   "clicks": 0,
   "size_kb": 1491,
   "part": "sys"
  },
  {
   "id": "tp82-openldap",
   "group": "sys-pki",
   "num": "TP8.2 · Systèmes",
   "title": "Installation, administration et sécurisation d'OpenLDAP",
   "desc": "Annuaire slapd pour isetn.lan : arbre universitaire (DIT), ajout, modification et suppression d'entrées, import CSV par lot, ACL olcAccess, puis tests anonyme, étudiant et enseignant.",
   "cmds": [
    "ldapadd -x -D \"cn=admin,dc=isetn,dc=lan\" -W -f",
    "ldapmodify -Y EXTERNAL -H ldapi:///"
   ],
   "cr": "cr/systemes/CR_TP8-2_OpenLDAP.pdf",
   "approj": "activepresenter/systemes/TP8-2_OpenLDAP_Simulation.approj",
   "real": false,
   "tool": "Ubuntu 24.04 + Windows 11",
   "pos": [
    300,
    300
   ],
   "short": "Annuaire OpenLDAP",
   "slides": 34,
   "commands": 19,
   "clicks": 0,
   "size_kb": 1065,
   "part": "sys"
  },
  {
   "id": "tp83-pki-ldap",
   "group": "sys-pki",
   "num": "TP8.3 · Systèmes",
   "title": "Intégration PKI & OpenLDAP, LDAPS et authentification par certificats",
   "desc": "Certificats serveurs avec SAN, publication des certificats et de la CRL dans LDAP (RFC 4523), LDAPS et SASL EXTERNAL, Nginx en HTTPS mTLS, Postfix STARTTLS, vsftpd FTPS, tests Windows et révocation.",
   "cmds": [
    "openssl ca -extensions server_cert",
    "ssl_verify_client on;"
   ],
   "cr": "cr/systemes/CR_TP8-3_Integration_PKI_LDAP.pdf",
   "approj": "activepresenter/systemes/TP8-3_PKI_LDAP_Simulation.approj",
   "real": false,
   "tool": "Ubuntu 24.04 + Windows 11",
   "pos": [
    235,
    378
   ],
   "short": "LDAPS et mTLS",
   "slides": 53,
   "commands": 32,
   "clicks": 2,
   "size_kb": 1975,
   "part": "sys"
  },
  {
   "id": "tp9-vpn-ipsec",
   "group": "sys-vpn",
   "num": "TP9 · Systèmes",
   "title": "VPN IPsec site à site – IKEv1",
   "desc": "Tunnel IPsec IKEv1 entre R1 et R2 dans trois contextes : sans NAT, avec PAT et exemption NAT, puis à travers un routeur NAT intermédiaire (NAT-T, UDP 4500), et dépannage.",
   "cmds": [
    "crypto isakmp policy 10",
    "access-list 110 deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255"
   ],
   "cr": "cr/systemes/CR_TP9_VPN_IPsec_IKEv1.pdf",
   "approj": "activepresenter/systemes/TP9_VPN_IPsec_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    70,
    250
   ],
   "short": "VPN IPsec IKEv1",
   "slides": 56,
   "commands": 39,
   "clicks": 0,
   "size_kb": 1630,
   "part": "sys"
  },
  {
   "id": "tp2-radius",
   "group": "net-auth",
   "num": "TP2 · Réseaux",
   "title": "Authentification RADIUS des administrateurs",
   "desc": "Serveur AAA Packet Tracer, clients RADIUS R1, SW1, ASA et WLC, connexions SSH et HTTPS avec des comptes centralisés, création et suppression centralisées, dépannage et compte local de secours.",
   "cmds": [
    "aaa authentication login RADIUS-LOGIN group radius local",
    "aaa authentication ssh console RADIUS LOCAL"
   ],
   "cr": "cr/reseaux/CR_TP2_Authentification_RADIUS.pdf",
   "approj": "activepresenter/reseaux/TP2_RADIUS_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    430,
    80
   ],
   "short": "RADIUS administrateurs",
   "slides": 59,
   "commands": 31,
   "clicks": 7,
   "size_kb": 1832,
   "part": "net"
  },
  {
   "id": "tp3-8021x",
   "group": "net-auth",
   "num": "TP3 · Réseaux",
   "title": "Contrôle d'accès réseau avec IEEE 802.1X",
   "desc": "Authentification Ethernet sur SW1 (port-control auto) et WLAN WPA2-Enterprise sur le WLC 3504, avec un serveur RADIUS : comptes, tests de succès et d'échec, panne du serveur et dépannage.",
   "cmds": [
    "aaa authentication dot1x default group radius",
    "authentication port-control auto"
   ],
   "cr": "cr/reseaux/CR_TP3_Controle_acces_8021X.pdf",
   "approj": "activepresenter/reseaux/TP3_8021X_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    560,
    70
   ],
   "short": "802.1X",
   "slides": 41,
   "commands": 19,
   "clicks": 5,
   "size_kb": 1216,
   "part": "net"
  },
  {
   "id": "tp4-hsrp",
   "group": "net-ha",
   "num": "TP4 · Réseaux",
   "title": "Haute disponibilité de la passerelle par défaut (HSRP)",
   "desc": "Passerelle virtuelle 192.168.0.254 partagée par R1 (actif) et R2 (secours), routage OSPF vers le serveur, scénarios de panne de routeur et de liaison WAN, erreur de VIP et suivi d'interface.",
   "cmds": [
    "standby 1 ip 192.168.0.254",
    "standby 1 priority 110"
   ],
   "cr": "cr/reseaux/CR_TP4_Haute_disponibilite_HSRP.pdf",
   "approj": "activepresenter/reseaux/TP4_HSRP_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    660,
    170
   ],
   "short": "HSRP et OSPF",
   "slides": 38,
   "commands": 22,
   "clicks": 0,
   "size_kb": 960,
   "part": "net"
  },
  {
   "id": "tp5-acl",
   "group": "net-filtre",
   "num": "TP5 · Réseaux",
   "title": "Les listes de contrôle d'accès (ACL)",
   "desc": "État de référence sans ACL, ACL étendue nommée qui bloque HTTP des étudiants vers le serveur, ACL standard sur les VTY, ordre des règles, puis dépannage de quatre ACL défectueuses.",
   "cmds": [
    "ip access-list extended ACL_ETUDIANTS",
    "ip access-group ACL_ETUDIANTS in"
   ],
   "cr": "cr/reseaux/CR_TP5_Listes_de_controle_acces.pdf",
   "approj": "activepresenter/reseaux/TP5_ACL_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    440,
    250
   ],
   "short": "ACL standard et étendue",
   "slides": 39,
   "commands": 21,
   "clicks": 0,
   "size_kb": 849,
   "part": "net"
  },
  {
   "id": "tp6-ips",
   "group": "net-filtre",
   "num": "TP6 · Réseaux",
   "title": "Système de prévention d'intrusion (IOS IPS)",
   "desc": "Réseau OSPF R1–R2–R3, environnement IOS IPS sur R1 (répertoire, politique IOSIPS, Syslog), sélection des catégories, IPS en sortie de Fa0/0, signature 2004:0 en blocage, tests et événements Syslog.",
   "cmds": [
    "ip ips name IOSIPS",
    "event-action deny-packet-inline"
   ],
   "cr": "cr/reseaux/CR_TP6_Prevention_intrusion_IPS.pdf",
   "approj": "activepresenter/reseaux/TP6_IPS_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    580,
    320
   ],
   "short": "IOS IPS",
   "slides": 40,
   "commands": 25,
   "clicks": 0,
   "size_kb": 1011,
   "part": "net"
  },
  {
   "id": "tp7-asa",
   "group": "net-filtre",
   "num": "TP7 · Réseaux",
   "title": "Mise en place et configuration d'un pare-feu Cisco ASA",
   "desc": "Trois zones (inside, dmz, outside) sur un ASA 5505, restriction no forward, routage par défaut, PAT du LAN, NAT statique du serveur DMZ, ACL OUTSIDE_IN (HTTPS seul) et LAN_OUT, puis neuf tests.",
   "cmds": [
    "nat (dmz,outside) static 203.0.113.3",
    "access-group OUTSIDE_IN in interface outside"
   ],
   "cr": "cr/reseaux/CR_TP7_Pare-feu_Cisco_ASA.pdf",
   "approj": "activepresenter/reseaux/TP7_ASA_Simulation.approj",
   "real": false,
   "tool": "Packet Tracer",
   "pos": [
    460,
    372
   ],
   "short": "Pare-feu ASA",
   "slides": 38,
   "commands": 24,
   "clicks": 0,
   "size_kb": 1204,
   "part": "net"
  }
 ],
 "zones": [
  {
   "x": 10,
   "y": 18,
   "w": 352,
   "h": 410,
   "name": "Sécurité des systèmes",
   "part": "sys"
  },
  {
   "x": 372,
   "y": 18,
   "w": 340,
   "h": 410,
   "name": "Sécurité des réseaux",
   "part": "net"
  }
 ]
};
