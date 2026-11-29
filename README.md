# Atelier Sécurité systèmes et réseaux – simulations des TP

Site des travaux pratiques de **sécurité des systèmes** et de **sécurité des réseaux** (RSI3, ISET Nabeul), réalisé par **Youssef Belghith** (RSI31, 2026–2027).

**Site en ligne :** https://youssefbelghith27.github.io/security-tp-simulations/

Chaque TP propose une **simulation interactive** (commandes à taper, valeurs à saisir, clics, mode démo et score), son **compte rendu PDF** (captures, explications, réponses aux questions) et son **projet ActivePresenter** (.approj).


## Sécurité des systèmes

| TP | Sujet | Simulation | Compte rendu | ActivePresenter |
|---|---|---|---|---|
| TP1 | Sécuriser un routeur Cisco | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp1-secure-router) | [PDF](cr/systemes/CR_TP1_Securiser_un_routeur.pdf) | [.approj](activepresenter/systemes/TP1_Secure_Router_Simulation.approj) |
| TP2 | Scan, reconnaissance et analyse des vulnérabilités | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp2-scan-vuln) | [PDF](cr/systemes/CR_TP2_Scan_et_vulnerabilites.pdf) | [.approj](activepresenter/systemes/TP2_Scan_Vulnerabilites_Simulation.approj) |
| TP3 | Sécurisation d'un serveur Linux Ubuntu | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp3-secure-server) | [PDF](cr/systemes/CR_TP3_Securisation_serveur_Ubuntu.pdf) | [.approj](activepresenter/systemes/TP3_Secure_Server_Simulation.approj) |
| TP8.1 | Infrastructure à clés publiques (PKI) avec OpenSSL | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp81-pki) | [PDF](cr/systemes/CR_TP8-1_PKI_OpenSSL.pdf) | [.approj](activepresenter/systemes/TP8-1_PKI_Simulation.approj) |
| TP8.2 | Installation, administration et sécurisation d'OpenLDAP | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp82-openldap) | [PDF](cr/systemes/CR_TP8-2_OpenLDAP.pdf) | [.approj](activepresenter/systemes/TP8-2_OpenLDAP_Simulation.approj) |
| TP8.3 | Intégration PKI & OpenLDAP, LDAPS et authentification par certificats | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp83-pki-ldap) | [PDF](cr/systemes/CR_TP8-3_Integration_PKI_LDAP.pdf) | [.approj](activepresenter/systemes/TP8-3_PKI_LDAP_Simulation.approj) |
| TP9 | VPN IPsec site à site – IKEv1 | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp9-vpn-ipsec) | [PDF](cr/systemes/CR_TP9_VPN_IPsec_IKEv1.pdf) | [.approj](activepresenter/systemes/TP9_VPN_IPsec_Simulation.approj) |

## Sécurité des réseaux

| TP | Sujet | Simulation | Compte rendu | ActivePresenter |
|---|---|---|---|---|
| TP2 | Authentification RADIUS des administrateurs | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp2-radius) | [PDF](cr/reseaux/CR_TP2_Authentification_RADIUS.pdf) | [.approj](activepresenter/reseaux/TP2_RADIUS_Simulation.approj) |
| TP3 | Contrôle d'accès réseau avec IEEE 802.1X | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp3-8021x) | [PDF](cr/reseaux/CR_TP3_Controle_acces_8021X.pdf) | [.approj](activepresenter/reseaux/TP3_8021X_Simulation.approj) |
| TP4 | Haute disponibilité de la passerelle par défaut (HSRP) | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp4-hsrp) | [PDF](cr/reseaux/CR_TP4_Haute_disponibilite_HSRP.pdf) | [.approj](activepresenter/reseaux/TP4_HSRP_Simulation.approj) |
| TP5 | Les listes de contrôle d'accès (ACL) | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp5-acl) | [PDF](cr/reseaux/CR_TP5_Listes_de_controle_acces.pdf) | [.approj](activepresenter/reseaux/TP5_ACL_Simulation.approj) |
| TP6 | Système de prévention d'intrusion (IOS IPS) | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp6-ips) | [PDF](cr/reseaux/CR_TP6_Prevention_intrusion_IPS.pdf) | [.approj](activepresenter/reseaux/TP6_IPS_Simulation.approj) |
| TP7 | Mise en place et configuration d'un pare-feu Cisco ASA | [Lancer](https://youssefbelghith27.github.io/security-tp-simulations/simulation.html?tp=tp7-asa) | [PDF](cr/reseaux/CR_TP7_Pare-feu_Cisco_ASA.pdf) | [.approj](activepresenter/reseaux/TP7_ASA_Simulation.approj) |

## Organisation des fichiers

```
index.html                     page d'accueil (deux parties, carte des TP)
simulation.html                lecteur (simulation.html?tp=<identifiant>)
assets/                        styles, catalogue, scripts
sims/                          données des 13 simulations
cr/systemes/  cr/reseaux/      comptes rendus PDF
activepresenter/systemes/  activepresenter/reseaux/   projets .approj
livrables/systemes/tp3-secure-server/   scripts et configurations du TP3
```

## Origine des écrans

Les écrans sont reconstitués à partir des configurations et des commandes des énoncés : ce sont des résultats attendus, signalés comme tels. Les sorties OpenSSL des TP8.1 et TP8.3 proviennent d'une exécution réelle.

Sites séparés par partie : [Sécurité des systèmes](https://youssefbelghith27.github.io/security-systems-tp-simulations/) · [Sécurité des réseaux](https://youssefbelghith27.github.io/security-network-tp-simulations/)
