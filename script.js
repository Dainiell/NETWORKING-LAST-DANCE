/* =========================================================
   SRWE // REVIEW — Networking 2 · Modules 12, 13, 14
   All questions are built from the three module PDFs:
   M12 WLAN Concepts · M13 WLAN Configuration · M14 Routing Concepts
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   MODULE INFO
   --------------------------------------------------------- */
const MODULES = {
  12: {
    code: "M12",
    title: "WLAN Concepts",
    desc: "How WLANs enable network connectivity — standards, components, CAPWAP, channels, threats and security.",
    topics: ["Introduction to Wireless", "WLAN Components", "WLAN Operation", "CAPWAP Operation", "Channel Management", "WLAN Threats", "Secure WLANs"]
  },
  13: {
    code: "M13",
    title: "WLAN Configuration",
    desc: "Implement a WLAN with a wireless router and a WLC — WPA2 PSK, WPA2 Enterprise, and troubleshooting.",
    topics: ["Remote Site WLAN", "Basic WLAN on the WLC", "WPA2 Enterprise on the WLC", "Troubleshoot WLAN Issues"]
  },
  14: {
    code: "M14",
    title: "Routing Concepts",
    desc: "How routers use packet information to make forwarding decisions — routing tables, AD, static vs dynamic.",
    topics: ["Path Determination", "Packet Forwarding", "Basic Router Configuration", "IP Routing Table", "Static and Dynamic Routing"]
  }
};

/* ---------------------------------------------------------
   QUESTION BANK
   [topic, question, options[], answer (index or [indices]), explanation]
   --------------------------------------------------------- */
const RAW = {
  12: [
    ["Introduction to Wireless", "Which IEEE standard is the basis of a Wireless Personal-Area Network (WPAN) such as Bluetooth and Zigbee?",
      ["IEEE 802.15", "IEEE 802.11", "IEEE 802.16", "IEEE 802.3"], 0,
      "WPANs are low-power, short-range networks based on the IEEE 802.15 standard and the 2.4 GHz frequency."],
    ["Introduction to Wireless", "What is the typical range of a WPAN?",
      ["20–30 ft (6–9 meters)", "Up to about 300 feet", "Up to 30 miles (50 km)", "A whole city or district"], 0,
      "WPAN is low power and short-range: 20–30 ft (6–9 meters)."],
    ["Introduction to Wireless", "A WLAN is a medium-sized network of up to about 300 feet. Which standard and frequencies does it use?",
      ["IEEE 802.11 using 2.4 or 5.0 GHz", "IEEE 802.15 using 2.4 GHz only", "IEEE 802.16 using licensed frequencies", "IEEE 802.3 using 900 MHz"], 0,
      "WLANs are based on IEEE 802.11 and use the 2.4 or 5.0 GHz frequency."],
    ["Introduction to Wireless", "Which type of wireless network covers an extensive geographic area for national or global communication?",
      ["WWAN", "WMAN", "WLAN", "WPAN"], 0,
      "A Wireless WAN (WWAN) covers an extensive area for national or global communication using specific licensed frequencies. A WMAN covers a city or district."],
    ["Introduction to Wireless", "Which type of wireless network covers a large geographic area such as a city or district?",
      ["WMAN", "WWAN", "WPAN", "WLAN"], 0,
      "A Wireless MAN (WMAN) covers a large area such as a city or district and uses specific licensed frequencies."],
    ["Introduction to Wireless", "WiMAX is an alternative to broadband wired internet. Which standard does it use and what is its range?",
      ["IEEE 802.16, up to 30 miles (50 km)", "IEEE 802.11ac, up to 300 ft", "IEEE 802.15, up to 300 ft (100 m)", "IEEE 802.3, up to 100 m"], 0,
      "WiMAX (Worldwide Interoperability for Microwave Access) uses IEEE 802.16 for up to 30 miles (50 km)."],
    ["Introduction to Wireless", "Which Bluetooth type supports a mesh topology to large-scale network devices?",
      ["Bluetooth Low Energy (BLE)", "Bluetooth Basic Rate/Enhanced Rate (BR/EDR)", "Bluetooth Classic Mesh-Rate", "Zigbee BR"], 0,
      "BLE supports mesh topology to large-scale network devices. BR/EDR supports point-to-point and is optimized for audio streaming."],
    ["Introduction to Wireless", "Which Bluetooth type supports point-to-point topologies and is optimized for audio streaming?",
      ["Bluetooth BR/EDR", "Bluetooth Low Energy (BLE)", "WiMAX", "Zigbee"], 0,
      "Bluetooth Basic Rate/Enhanced Rate (BR/EDR) supports point-to-point topologies and is optimized for audio streaming."],
    ["Introduction to Wireless", "What is the maximum device-pairing distance of Bluetooth according to the module?",
      ["Up to 300 ft (100 m)", "Up to 30 ft (9 m)", "Up to 30 miles (50 km)", "Up to 1 km"], 0,
      "Bluetooth is an IEEE WPAN standard used for device pairing at up to 300 ft (100 m)."],
    ["Introduction to Wireless", "Which cellular broadband standard is internationally recognized?",
      ["GSM (Global System of Mobile)", "CDMA (Code Division Multiple Access)", "WiMAX", "BLE"], 0,
      "GSM is internationally recognized; CDMA is primarily used in the US."],
    ["Introduction to Wireless", "Which wireless technology needs a clear line of sight to a geostationary satellite and is typically used in rural areas without cable or DSL?",
      ["Satellite Broadband", "Cellular Broadband", "WiMAX", "Bluetooth"], 0,
      "Satellite Broadband uses a directional dish aligned with a satellite in geostationary orbit, needs clear line of sight, and is common in rural areas."],
    ["Introduction to Wireless", "Which 802.11 standard uses 5 GHz, supports up to 54 Mb/s, and is NOT interoperable with 802.11b or 802.11g?",
      ["802.11a", "802.11g", "802.11n", "802.11ac"], 0,
      "802.11a: 5 GHz, up to 54 Mb/s, not interoperable with 802.11b or 802.11g."],
    ["Introduction to Wireless", "Which 802.11 standard has data rates up to 11 Mb/s and a longer range than 802.11a, better penetrating building structures?",
      ["802.11b", "802.11a", "802.11g", "802.11ac"], 0,
      "802.11b: 2.4 GHz, up to 11 Mb/s, longer range than 802.11a and better at penetrating buildings."],
    ["Introduction to Wireless", "Which 802.11 standard operates at 2.4 GHz with up to 54 Mb/s and is backward compatible with 802.11b?",
      ["802.11g", "802.11a", "802.11ac", "802.11"], 0,
      "802.11g: 2.4 GHz, up to 54 Mb/s, backward compatible with 802.11b."],
    ["Introduction to Wireless", "Which 802.11 standard operates in both 2.4 and 5 GHz with 150–600 Mb/s and requires multiple antennas with MIMO?",
      ["802.11n", "802.11ac", "802.11g", "802.11a"], 0,
      "802.11n: 2.4 and 5 GHz, 150–600 Mb/s, requires multiple antennas with MIMO technology."],
    ["Introduction to Wireless", "Which 802.11 standard operates at 5 GHz with 450 Mb/s – 1.3 Gb/s and supports up to eight antennas?",
      ["802.11ac", "802.11n", "802.11ax", "802.11a"], 0,
      "802.11ac: 5 GHz, 450 Mb/s – 1.3 Gb/s, supports up to eight antennas."],
    ["Introduction to Wireless", "Which 802.11 standard is known as High-Efficiency Wireless (HEW)?",
      ["802.11ax", "802.11ac", "802.11n", "802.11g"], 0,
      "802.11ax is High-Efficiency Wireless (HEW), operating at 2.4 and 5 GHz and capable of using 1 GHz and 7 GHz."],
    ["Introduction to Wireless", "What was the maximum data rate of the original 802.11 standard?",
      ["2 Mb/s", "11 Mb/s", "54 Mb/s", "600 Mb/s"], 0,
      "The original 802.11 standard used 2.4 GHz with data rates up to 2 Mb/s."],
    ["Introduction to Wireless", "Which 802.11 standards operate in the 5 GHz (SHF) band? (Choose three.)",
      ["802.11a", "802.11ac", "802.11n", "802.11b", "802.11g"], [0, 1, 2],
      "5 GHz (SHF): 802.11a/n/ac/ax. 2.4 GHz (UHF): 802.11b/g/n/ax."],
    ["Introduction to Wireless", "Which organization regulates the allocation of radio spectrum and satellite orbits?",
      ["ITU (International Telecommunication Union)", "IEEE", "Wi-Fi Alliance", "IETF"], 0,
      "The ITU regulates allocation of the radio spectrum and satellite orbits."],
    ["Introduction to Wireless", "Which organization specifies how a radio frequency is modulated to carry information and maintains the 802 LAN/MAN standards?",
      ["IEEE", "ITU", "Wi-Fi Alliance", "ISO"], 0,
      "IEEE specifies how RF is modulated and maintains the IEEE 802 LAN/MAN family of standards."],
    ["Introduction to Wireless", "Which organization is an association of vendors whose objective is to improve the interoperability of 802.11-based products?",
      ["Wi-Fi Alliance", "IEEE", "ITU", "IANA"], 0,
      "The Wi-Fi Alliance promotes WLAN growth and improves the interoperability of 802.11 products."],

    ["WLAN Components", "A laptop has no integrated wireless NIC. What can be used so it can communicate wirelessly?",
      ["A USB wireless adapter", "A WLC", "A RADIUS server", "A directional antenna only"], 0,
      "If a device does not have an integrated wireless NIC, a USB wireless adapter can be used."],
    ["WLAN Components", "A home wireless router serves which three roles? (Choose three.)",
      ["Access point", "Switch", "Router", "Wireless LAN Controller", "RADIUS server"], [0, 1, 2],
      "Wireless routers act as an access point (wireless access), a switch (wired devices) and a router (default gateway to other networks/internet)."],
    ["WLAN Components", "After wireless clients discover nearby APs, what do they attempt next?",
      ["Associate and authenticate with an AP", "Send a CAPWAP tunnel request", "Request a RADIUS shared key", "Flood an ARP request"], 0,
      "Clients use their wireless NIC to discover APs, then attempt to associate and authenticate with an AP."],
    ["WLAN Components", "Which type of AP is a standalone device configured through a CLI or GUI and managed manually by an administrator?",
      ["Autonomous AP", "Controller-based AP", "Lightweight AP (LAP)", "FlexConnect AP"], 0,
      "Autonomous APs are standalone, act independently and are configured and managed manually."],
    ["WLAN Components", "Which protocol do lightweight APs (LAPs) use to communicate with a WLAN controller?",
      ["LWAPP", "LLDP", "STP", "SNMP"], 0,
      "Controller-based APs (LAPs) use the Lightweight Access Point Protocol (LWAPP) to communicate with a WLC."],
    ["WLAN Components", "Which antenna provides 360-degree coverage and is ideal in houses and office areas?",
      ["Omnidirectional", "Yagi", "Parabolic dish", "Directional"], 0,
      "Omnidirectional antennas provide 360-degree coverage."],
    ["WLAN Components", "Yagi and parabolic dish antennas are examples of which antenna type?",
      ["Directional", "Omnidirectional", "MIMO", "Isotropic"], 0,
      "Directional antennas focus the radio signal in a specific direction, e.g. Yagi and parabolic dish."],
    ["WLAN Components", "MIMO uses multiple antennas to increase bandwidth. Up to how many antennas?",
      ["Eight", "Two", "Four", "Sixteen"], 0,
      "Multiple Input Multiple Output (MIMO) uses up to eight antennas to increase bandwidth."],

    ["WLAN Operation", "Which 802.11 topology mode connects clients in a peer-to-peer manner without an AP?",
      ["Ad hoc mode", "Infrastructure mode", "ESS mode", "Mesh controller mode"], 0,
      "Ad hoc mode connects clients peer-to-peer without an AP. Infrastructure mode uses an AP."],
    ["WLAN Operation", "A smartphone with cellular data creates a personal hotspot. This is called?",
      ["Tethering", "Infrastructure mode", "BSS", "CAPWAP"], 0,
      "Tethering is a variation of the ad hoc topology where a phone/tablet with cellular data creates a personal hotspot."],
    ["WLAN Operation", "Which topology block uses a single AP to interconnect all associated wireless clients?",
      ["Basic Service Set (BSS)", "Extended Service Set (ESS)", "Ad hoc", "Distribution System"], 0,
      "A BSS uses a single AP. Clients in different BSSs cannot communicate."],
    ["WLAN Operation", "What is an Extended Service Set (ESS)?",
      ["A union of two or more BSSs interconnected by a wired distribution system", "A single AP serving all clients", "A peer-to-peer network without an AP", "A cellular hotspot shared by a phone"], 0,
      "An ESS is a union of two or more BSSs interconnected by a wired distribution system; clients in each BSS can communicate through the ESS."],
    ["WLAN Operation", "Why do WLANs use CSMA/CA instead of detecting collisions?",
      ["WLANs are half-duplex and a client cannot hear while it is sending", "WLANs are full-duplex and never collide", "APs use CAPWAP to prevent collisions", "Collisions only occur on 5 GHz"], 0,
      "WLANs are half-duplex; a client cannot 'hear' while sending, so collisions cannot be detected — they must be avoided (CSMA/CA)."],
    ["WLAN Operation", "In CSMA/CA, after a client finds the channel idle, what does it send to the AP?",
      ["A Ready to Send (RTS) message", "A Clear to Send (CTS) message", "A beacon frame", "An ACK frame"], 0,
      "The client sends an RTS to request dedicated access; the AP replies with a CTS granting access."],
    ["WLAN Operation", "In CSMA/CA, what does a wireless client assume if it does not receive an acknowledgment?",
      ["A collision occurred, so it restarts the process", "The AP is rogue", "The data arrived successfully", "The channel is non-overlapping"], 0,
      "All transmissions are acknowledged. No ACK = the client assumes a collision occurred and restarts."],
    ["WLAN Operation", "In CSMA/CA, what does a client do if it does not receive a CTS message?",
      ["Waits a random amount of time before restarting the process", "Transmits the data anyway", "Switches to 5 GHz", "Sends a probe request"], 0,
      "If no CTS is received, the client waits a random amount of time before restarting."],
    ["WLAN Operation", "What is the correct order of the three-stage process for a wireless client to join an AP?",
      ["Discover → Authenticate → Associate", "Associate → Authenticate → Discover", "Authenticate → Discover → Associate", "Discover → Associate → Authenticate"], 0,
      "Wireless devices discover an AP, authenticate with the AP, then associate with the AP."],
    ["WLAN Operation", "Which parameters must a wireless client and AP agree on for successful association? (Choose three.)",
      ["SSID", "Security mode", "Channel settings", "Default gateway of the ISP", "Router's console password"], [0, 1, 2],
      "Client and AP must agree on SSID, password, network mode, security mode, and channel settings."],
    ["WLAN Operation", "In passive discovery mode, how does an AP advertise its service?",
      ["By periodically sending broadcast beacon frames with the SSID, supported standards and security settings", "By waiting for clients to send probe requests", "By sending RTS frames", "Through the CAPWAP tunnel"], 0,
      "Passive mode: the AP openly advertises by sending broadcast beacon frames."],
    ["WLAN Operation", "In active discovery mode, what does the wireless client do?",
      ["Broadcasts a probe request frame on multiple channels (it must know the SSID)", "Waits for beacon frames", "Sends a CTS to the AP", "Uses DPP to onboard"], 0,
      "Active mode: the client must know the SSID and initiates by broadcasting a probe request on multiple channels."],

    ["CAPWAP Operation", "What does CAPWAP enable?",
      ["A WLC to manage multiple APs and WLANs", "An AP to act as a RADIUS server", "Clients to roam without authentication", "Routers to exchange OSPF routes"], 0,
      "CAPWAP (Control and Provisioning of Wireless Access Points) is an IEEE standard protocol that enables a WLC to manage multiple APs and WLANs."],
    ["CAPWAP Operation", "Which UDP ports does CAPWAP use to tunnel traffic between an AP and a WLC?",
      ["UDP 5246 and 5247", "UDP 1812 and 1813", "UDP 1645 and 1646", "TCP 22 and 23"], 0,
      "CAPWAP encapsulates and forwards WLAN client traffic over tunnels using UDP ports 5246 and 5247."],
    ["CAPWAP Operation", "CAPWAP is based on LWAPP but adds additional security with what?",
      ["DTLS (Datagram Transport Layer Security)", "TKIP", "WEP", "SAE"], 0,
      "CAPWAP is based on LWAPP but adds security with DTLS."],
    ["CAPWAP Operation", "Which IP protocol numbers does CAPWAP use over IPv4 and IPv6?",
      ["IPv4 uses IP protocol 17, IPv6 uses IP protocol 136", "IPv4 uses 6, IPv6 uses 17", "IPv4 uses 136, IPv6 uses 17", "Both use IP protocol 50"], 0,
      "CAPWAP operates over IPv4 (IP protocol 17) and IPv6 (IP protocol 136)."],
    ["CAPWAP Operation", "In the split MAC architecture, which function is performed by the AP?",
      ["Beacons and probe responses", "Authentication", "Association and re-association of roaming clients", "Frame translation to other protocols"], 0,
      "AP MAC functions: beacons/probe responses, packet ACKs and retransmissions, frame queueing/prioritization, MAC layer encryption/decryption."],
    ["CAPWAP Operation", "In the split MAC architecture, which function is performed by the WLC?",
      ["Termination of 802.11 traffic on a wired interface", "Packet acknowledgements and retransmissions", "Frame queueing and packet prioritization", "MAC layer data encryption and decryption"], 0,
      "WLC MAC functions: authentication, association/re-association of roaming clients, frame translation, termination of 802.11 traffic on a wired interface."],
    ["CAPWAP Operation", "Which statement about DTLS on a WLC is true?",
      ["Control channel encryption is enabled by default; data encryption is disabled by default and needs a DTLS license", "Data encryption is enabled by default; control encryption needs a license", "DTLS is disabled by default for everything", "DTLS only protects client-to-AP traffic"], 0,
      "DTLS secures the CAPWAP control channel by default. Data encryption is disabled by default and requires a DTLS license on the WLC."],
    ["CAPWAP Operation", "A FlexConnect AP has lost CAPWAP connectivity with the WLC. Which mode is it in?",
      ["Standalone mode", "Connected mode", "Ad hoc mode", "Monitor mode"], 0,
      "Standalone mode: WLC unreachable — the AP can switch client data locally and perform client authentication locally."],
    ["CAPWAP Operation", "What does FlexConnect enable?",
      ["Configuration and control of APs over a WAN link", "Peer-to-peer clients without an AP", "Automatic channel bonding", "RADIUS accounting on the AP"], 0,
      "FlexConnect enables the configuration and control of APs over a WAN link."],

    ["Channel Management", "Which modulation technique spreads a signal over a larger frequency band and is used by 802.11b devices?",
      ["DSSS", "FHSS", "OFDM", "MIMO"], 0,
      "Direct-Sequence Spread Spectrum (DSSS) is used by 802.11b to avoid interference in 2.4 GHz."],
    ["Channel Management", "Which technique rapidly switches a carrier signal among many channels and was used by the original 802.11 standard?",
      ["FHSS", "DSSS", "OFDM", "CSMA/CA"], 0,
      "Frequency-Hopping Spread Spectrum (FHSS): sender and receiver must be synchronized. Used by the original 802.11."],
    ["Channel Management", "Which technique has a single channel using multiple sub-channels on adjacent frequencies and is used by 802.11a/g/n/ac?",
      ["OFDM", "FHSS", "DSSS", "TKIP"], 0,
      "Orthogonal Frequency-Division Multiplexing (OFDM) is used by 802.11a/g/n/ac."],
    ["Channel Management", "In the 2.4 GHz band, each channel is allotted how much bandwidth and how far apart are channels?",
      ["22 MHz bandwidth, separated by 5 MHz", "20 MHz bandwidth, separated by 20 MHz", "5 MHz bandwidth, separated by 22 MHz", "40 MHz bandwidth, separated by 10 MHz"], 0,
      "2.4 GHz channels are 22 MHz wide and separated from the next channel by 5 MHz."],
    ["Channel Management", "Best practice for 802.11b/g/n WLANs needing multiple APs is to use which non-overlapping channels?",
      ["1, 6 and 11", "1, 5 and 9", "36, 48 and 60", "2, 7 and 12"], 0,
      "Use non-overlapping channels 1, 6, and 11 in 2.4 GHz."],
    ["Channel Management", "For 5 GHz 802.11a/n/ac, how many channels are there and how far apart?",
      ["24 channels, separated by 20 MHz", "11 channels, separated by 5 MHz", "14 channels, separated by 22 MHz", "3 channels, separated by 40 MHz"], 0,
      "5 GHz has 24 channels, each separated from the next by 20 MHz."],
    ["Channel Management", "According to the module, which are non-overlapping 5 GHz channels?",
      ["36, 48 and 60", "1, 6 and 11", "36, 40 and 44", "100, 104 and 108"], 0,
      "The module lists 36, 48, and 60 as non-overlapping 5 GHz channels."],
    ["Channel Management", "What happens when demand for a specific wireless channel is too high?",
      ["The channel becomes oversaturated, degrading communication quality", "The AP automatically switches to 802.11ax", "Clients switch to ad hoc mode", "The WLC disables DTLS"], 0,
      "Frequency channel saturation degrades the quality of communication."],

    ["WLAN Threats", "What is a rogue AP?",
      ["An AP or wireless router connected to a corporate network without explicit authorization and against policy", "An AP that uses WPA3", "An AP managed by a WLC", "An AP in FlexConnect standalone mode"], 0,
      "A rogue AP is connected without authorization and can be used to capture MACs/data, gain access, or launch MITM attacks."],
    ["WLAN Threats", "An attacker sets up a rogue AP with the same SSID as a legitimate AP. What attack is this?",
      ["Evil twin AP (man-in-the-middle) attack", "DoS attack by accidental interference", "MAC address filtering bypass", "SSID cloaking"], 0,
      "The 'evil twin AP' is a popular wireless MITM attack using the same SSID as a legitimate AP."],
    ["WLAN Threats", "How should organizations prevent the installation of rogue APs?",
      ["Configure WLCs with rogue AP policies and use monitoring software for unauthorized APs", "Disable DHCP on all routers", "Use only omnidirectional antennas", "Use channel 1 only"], 0,
      "Configure WLCs with rogue AP policies and actively monitor the radio spectrum."],
    ["WLAN Threats", "Defeating a MITM attack begins with what?",
      ["Identifying legitimate devices on the WLAN by authenticating users", "Changing to 5 GHz", "Disabling beacons", "Upgrading firmware"], 0,
      "First identify legitimate devices (users must be authenticated), then monitor for abnormal devices or traffic."],
    ["WLAN Threats", "Which is a cause of wireless DoS attacks listed in the module?",
      ["Improperly configured devices", "Using non-overlapping channels", "Using WPA3", "Using DTLS"], 0,
      "Wireless DoS can result from improperly configured devices, a malicious user intentionally interfering, or accidental interference."],
    ["WLAN Threats", "Which is a recommended way to minimize DoS risk from misconfigured devices and malicious attacks?",
      ["Harden all devices, keep passwords secure, create backups, make config changes off-hours", "Broadcast the SSID more often", "Use open authentication", "Disable all firewalls"], 0,
      "Harden devices, secure passwords, create backups, and incorporate changes off-hours."],
    ["WLAN Threats", "Which wireless threats are listed in the module? (Choose three.)",
      ["Interception of data", "Wireless intruders", "Rogue APs", "Longest-match routing", "Equal cost load balancing"], [0, 1, 2],
      "Threats: interception of data, wireless intruders, DoS attacks, and rogue APs."],

    ["Secure WLANs", "Which security feature disables the SSID beacon frame so clients must be manually configured with the SSID?",
      ["SSID cloaking", "MAC address filtering", "Open system authentication", "WPA3-Personal"], 0,
      "SSID cloaking disables the SSID beacon frame."],
    ["Secure WLANs", "Which feature lets an administrator permit or deny wireless access based on a client's physical hardware address?",
      ["MAC address filtering", "SSID cloaking", "Port forwarding", "QoS"], 0,
      "MAC address filtering permits or denies clients based on their MAC address."],
    ["Secure WLANs", "Which authentication requires no password, is used in public areas, and leaves security (e.g. VPN) to the client?",
      ["Open system authentication", "Shared key authentication", "WPA2-Enterprise", "WPA3-Personal"], 0,
      "Open system authentication: no password; the client provides security such as a VPN."],
    ["Secure WLANs", "Which shared key method uses RC4 with a static key and should never be used?",
      ["WEP", "WPA", "WPA2", "WPA3"], 0,
      "WEP uses Rivest Cipher 4 (RC4) with a static key — no longer recommended."],
    ["Secure WLANs", "Which method uses TKIP, which changes the key for each packet?",
      ["WPA", "WEP", "WPA2", "WPA3"], 0,
      "WPA is a Wi-Fi Alliance standard that secures data with Temporal Key Integrity Protocol (TKIP)."],
    ["Secure WLANs", "Which method uses AES, considered the strongest encryption protocol?",
      ["WPA2", "WEP", "WPA", "Open"], 0,
      "WPA2 uses the Advanced Encryption Standard (AES)."],
    ["Secure WLANs", "Which security method disallows outdated legacy protocols and requires Protected Management Frames (PMF)?",
      ["WPA3", "WPA2", "WPA", "WEP"], 0,
      "WPA3 is the next generation of Wi-Fi security and requires PMF."],
    ["Secure WLANs", "WPA2 Personal authenticates users with what?",
      ["A pre-shared key (PSK) — no special authentication server needed", "A RADIUS server and 802.1X", "A digital certificate from the ITU", "DPP"], 0,
      "Personal mode is for home/small office; clients use a pre-shared password."],
    ["Secure WLANs", "WPA2 Enterprise requires which server, and which standard for user authentication?",
      ["A RADIUS server, with 802.1X using EAP", "A DHCP server, with 802.11ax", "An SNMP server, with TKIP", "A DNS server, with SAE"], 0,
      "Enterprise needs a RADIUS server; users authenticate using 802.1X, which uses EAP."],
    ["Secure WLANs", "Which encryption protocol is used by WPA and provides support for legacy WLAN equipment?",
      ["TKIP", "AES", "CCMP", "SAE"], 0,
      "TKIP is used by WPA and supports legacy equipment; it uses WEP but encrypts the Layer 2 payload using TKIP."],
    ["Secure WLANs", "AES uses which protocol that lets destination hosts recognize if encrypted and non-encrypted bits have been altered?",
      ["CCMP", "TKIP", "LWAPP", "DTLS"], 0,
      "AES uses Counter Cipher Mode with Block Chaining Message Authentication Code Protocol (CCMP)."],
    ["Secure WLANs", "Which UDP ports does RADIUS use for authentication and accounting?",
      ["1812 for authentication, 1813 for accounting", "5246 for authentication, 5247 for accounting", "1813 for authentication, 1812 for accounting", "161 for authentication, 162 for accounting"], 0,
      "RADIUS uses UDP 1812 (authentication) and 1813 (accounting), but can also use 1645 and 1646."],
    ["Secure WLANs", "In enterprise authentication, what is the shared key used for?",
      ["To authenticate the AP with the RADIUS server", "To encrypt beacon frames", "To log in to the router GUI", "To create the SSID"], 0,
      "Required info: RADIUS server IP, UDP port numbers, and a shared key used to authenticate the AP with the RADIUS server."],
    ["Secure WLANs", "WPA3-Personal thwarts brute force attacks by using what?",
      ["Simultaneous Authentication of Equals (SAE)", "Opportunistic Wireless Encryption (OWE)", "Device Provisioning Protocol (DPP)", "TKIP"], 0,
      "WPA3-Personal uses SAE."],
    ["Secure WLANs", "WPA3-Enterprise uses 802.1X/EAP and requires what?",
      ["A 192-bit cryptographic suite", "A static WEP key", "Open authentication", "UDP 5246"], 0,
      "WPA3-Enterprise requires a 192-bit cryptographic suite and eliminates mixing of security protocols."],
    ["Secure WLANs", "WPA3 Open Networks use no authentication but encrypt all wireless traffic with what?",
      ["Opportunistic Wireless Encryption (OWE)", "SAE", "DPP", "RC4"], 0,
      "Open Networks use OWE to encrypt all wireless traffic."],
    ["Secure WLANs", "Which protocol does WPA3 use for IoT onboarding?",
      ["Device Provisioning Protocol (DPP)", "SAE", "OWE", "CAPWAP"], 0,
      "IoT Onboarding uses DPP to quickly onboard IoT devices."]
  ],

  13: [
    ["Remote Site WLAN", "What do integrated wireless routers used by home and small offices typically include? (Choose three.)",
      ["A switch for wired clients", "A port for an internet connection (WAN)", "Wireless components for client access", "A built-in RADIUS server", "A WLC for managing LAPs"], [0, 1, 2],
      "Integrated routers include a switch, an internet (WAN) port, and wireless components."],
    ["Remote Site WLAN", "Who usually configures the cable or DSL modem?",
      ["The service provider's representative, on-site or remotely", "The end user through the WLC", "The Wi-Fi Alliance", "The RADIUS server automatically"], 0,
      "Cable or DSL modem configuration is usually done by the service provider's representative."],
    ["Remote Site WLAN", "What should be your first priority when setting up a wireless router, for security reasons?",
      ["Change the default username and password", "Enable port forwarding", "Configure QoS", "Create a wireless mesh"], 0,
      "Default IPs, usernames and passwords can easily be found online, so change them first."],
    ["Remote Site WLAN", "Which word is commonly used as the default username and password on wireless routers?",
      ["admin", "cisco", "root", "class"], 0,
      "The word 'admin' is commonly used as the default username and password."],
    ["Remote Site WLAN", "How do you access the wireless router's configuration GUI?",
      ["Open a web browser and enter the router's default IP address", "SSH into the WLC management interface", "Use a console cable to the AP", "Send a probe request"], 0,
      "Open a web browser and enter the default IP address of the wireless router."],
    ["Remote Site WLAN", "Basic network setup: which step comes right after 'Change the default DHCP IPv4 addresses'?",
      ["Renew the IP address", "Log in with the new administrative password", "Change the default administrative password", "Configure the SSID"], 0,
      "Order: log in → change admin password → log in with new password → change default DHCP IPv4 addresses → renew IP → log in with new IP."],
    ["Remote Site WLAN", "What is the final step of the basic network setup?",
      ["Log in to the router with the new IP address", "Renew the IP address", "Configure the passphrase", "Change the network mode"], 0,
      "The last step is logging in to the router using the new IP address."],
    ["Remote Site WLAN", "In basic wireless setup, which step identifies which 802.11 standard will be implemented?",
      ["Change the network mode", "Configure the SSID", "Configure the channel", "Configure the passphrase"], 0,
      "Changing the network mode identifies which 802.11 standard is to be implemented."],
    ["Remote Site WLAN", "When configuring the channel in basic wireless setup, what should you ensure?",
      ["There are no overlapping channels in use", "All APs use the same channel", "Channel 14 is used", "DTLS is enabled"], 0,
      "Configure the channel ensuring there are no overlapping channels in use."],
    ["Remote Site WLAN", "You create a wireless mesh to extend range beyond approximately what distance?",
      ["45 meters indoors and 90 meters outdoors", "10 meters indoors and 20 meters outdoors", "100 meters indoors and 300 meters outdoors", "6–9 meters indoors"], 0,
      "Beyond about 45 m indoors and 90 m outdoors, create a wireless mesh."],
    ["Remote Site WLAN", "How do you create a wireless mesh network?",
      ["Add access points with the same settings, except using different channels", "Add APs with different SSIDs on the same channel", "Use ad hoc mode on every client", "Replace the router with a WLC"], 0,
      "Mesh APs share the same settings but use different channels to prevent interference."],
    ["Remote Site WLAN", "What does NAT do on a wireless router?",
      ["Translates a private (local) source IPv4 address to a public (global) address", "Assigns IPv6 addresses to each device", "Prioritizes voice traffic", "Encrypts the CAPWAP tunnel"], 0,
      "NAT translates private addresses to public ones (reversed for incoming packets)."],
    ["Remote Site WLAN", "How does NAT make sharing one public IPv4 address possible?",
      ["By tracking the source port numbers for every session established by a device", "By assigning each device its own public address", "By using MAC filtering", "By using SSID cloaking"], 0,
      "NAT tracks source port numbers for every session."],
    ["Remote Site WLAN", "If your ISP has IPv6 enabled, what will you see?",
      ["A unique IPv6 address for each device", "One shared IPv6 address via NAT", "No IPv6 address at all", "Only link-local addresses on the WAN"], 0,
      "With IPv6 enabled by the ISP, each device gets a unique IPv6 address."],
    ["Remote Site WLAN", "What does configuring QoS on a wireless router accomplish?",
      ["Guarantees time-sensitive traffic like voice and video is prioritized over email and web browsing", "Blocks all TCP and UDP ports", "Extends wireless range", "Translates private addresses"], 0,
      "QoS prioritizes voice/video over less time-sensitive traffic."],
    ["Remote Site WLAN", "What is port forwarding?",
      ["A rule-based method of directing traffic between devices on separate networks", "Temporarily opening inbound ports when an outbound request uses a designated port range", "Prioritizing voice traffic", "Blocking all inbound ports"], 0,
      "Port forwarding is a rule-based method of directing traffic between devices on separate networks."],
    ["Remote Site WLAN", "Which feature temporarily forwards data through inbound ports to a device only when a designated port range is used for an outbound request?",
      ["Port triggering", "Port forwarding", "NAT", "QoS"], 0,
      "Port triggering forwards data to a computer only when a designated outbound port range is used."],
    ["Remote Site WLAN", "Why do wireless routers typically block TCP and UDP ports?",
      ["To prevent unauthorized access in and out of the LAN", "To save bandwidth on 2.4 GHz", "To force clients to use IPv6", "Because NAT requires it"], 0,
      "Blocking ports prevents unauthorized access; port forwarding opens specific ones when needed."],
    ["Remote Site WLAN", "The wireless router uses which service to automatically provide addressing information to connected devices?",
      ["DHCP", "DNS", "SNMP", "CDP"], 0,
      "The wireless router uses DHCP to automatically provide addressing."],

    ["Basic WLAN on the WLC", "Why is a controller-based AP often called a lightweight AP (LAP)?",
      ["It requires no initial configuration and is managed by the WLC", "It weighs less than autonomous APs", "It only supports 2.4 GHz", "It has no antennas"], 0,
      "Controller-based APs require no initial configuration and are automatically configured and managed by the WLC."],
    ["Basic WLAN on the WLC", "When are controller-based APs most useful?",
      ["When many APs are required in the network", "In a single-room home network", "Only for ad hoc networks", "When no switch is available"], 0,
      "As more APs are added, each one is automatically configured and managed by the WLC."],
    ["Basic WLAN on the WLC", "In the module topology, what is the WLC management interface IP address?",
      ["192.168.200.254", "192.168.200.3", "192.168.200.1", "172.16.1.254"], 0,
      "WLC Management = 192.168.200.254/24. AP1 = 192.168.200.3, R1 F0/1.1 = 192.168.200.1."],
    ["Basic WLAN on the WLC", "In the module topology, which IP address does AP1 use?",
      ["192.168.200.3", "192.168.200.254", "172.16.1.1", "192.168.5.254"], 0,
      "AP1 Wired 0 interface = 192.168.200.3."],
    ["Basic WLAN on the WLC", "Which WLC page is a dashboard showing configured WLANs, associated APs, active clients, and rogue APs?",
      ["Network Summary", "Advanced Summary", "Trap Receivers", "DHCP Scopes"], 0,
      "The Network Summary page gives a quick overview, including the number of rogue APs and clients."],
    ["Basic WLAN on the WLC", "How does the WLC know the AP is connected to FastEthernet 0/1 on the switch?",
      ["Cisco Discovery Protocol (CDP) is active on the network", "Through RADIUS accounting", "Through SNMP traps", "Through DHCP option 43 only"], 0,
      "Because CDP is active, the WLC knows which switch port the AP is connected to."],
    ["Basic WLAN on the WLC", "On a Cisco 3504 Wireless Controller, how do you access the advanced Summary page?",
      ["Click Advanced in the upper right-hand corner", "Click MANAGEMENT > SNMP", "Click SECURITY > RADIUS", "Click Clients in the left menu"], 0,
      "Click Advanced in the upper right-hand corner to access all features of the WLC."],
    ["Basic WLAN on the WLC", "The ports on a WLC are essentially what type of port?",
      ["Trunk ports carrying traffic from multiple VLANs", "Access ports for a single VLAN", "Console ports", "Routed WAN ports"], 0,
      "WLC ports are essentially trunk ports carrying traffic from multiple VLANs to a switch for distribution to APs."],
    ["Basic WLAN on the WLC", "What is the FIRST step of basic WLAN configuration on the WLC?",
      ["Create the WLAN", "Select the interface", "Secure the WLAN", "Monitor the WLAN"], 0,
      "Steps: Create → Apply and Enable → Select Interface → Secure → Verify → Monitor → View client info."],
    ["Basic WLAN on the WLC", "In basic WLAN configuration on the WLC, which step comes right after 'Select the Interface'?",
      ["Secure the WLAN", "Apply and Enable the WLAN", "Monitor the WLAN", "Create the WLAN"], 0,
      "After selecting the interface that will carry the WLAN traffic, you secure the WLAN using the Security tab."],
    ["Basic WLAN on the WLC", "Which WLC tab is used to access the advanced Summary page and confirm the WLAN has a client using its services?",
      ["Monitor", "Security", "Controller", "Management"], 0,
      "Step 6 'Monitor the WLAN' uses the Monitor tab."],
    ["Basic WLAN on the WLC", "Where do you click to view more information about clients connected to the WLAN?",
      ["Clients in the left menu", "Advanced > DHCP", "SECURITY > AAA", "WIRELESS > Global Configuration"], 0,
      "Step 7: click Clients in the left menu."],
    ["Basic WLAN on the WLC", "In the WLC basic WLAN example, what SSID name was created?",
      ["Wireless_LAN", "Wireless_Management", "vlan5", "Home_Net"], 0,
      "A new WLAN with SSID name Wireless_LAN was created."],

    ["WPA2 Enterprise on the WLC", "What are SNMP log messages forwarded by the WLC called?",
      ["Traps", "Beacons", "Probes", "Scopes"], 0,
      "The WLC forwards all SNMP log messages (traps) to the SNMP server."],
    ["WPA2 Enterprise on the WLC", "What is the WLC menu path to configure a new SNMP trap receiver?",
      ["MANAGEMENT > SNMP > Trap Receivers > New...", "SECURITY > RADIUS > Authentication > New...", "CONTROLLER > Interfaces > New...", "WLANs > Go"], 0,
      "Click MANAGEMENT, SNMP, Trap Receivers, then New..."],
    ["WPA2 Enterprise on the WLC", "What information do you enter for a new SNMP trap receiver?",
      ["The SNMP Community name and the IP address of the SNMP server", "The shared secret and UDP 1812", "The VLAN ID and DHCP pool", "The SSID and passphrase"], 0,
      "Enter the community name and the IPv4/IPv6 address of the SNMP server, then Apply."],
    ["WPA2 Enterprise on the WLC", "What is the WLC menu path to add a RADIUS authentication server?",
      ["SECURITY > RADIUS > Authentication > New...", "MANAGEMENT > SNMP > Trap Receivers > New...", "CONTROLLER > Interfaces > New...", "WIRELESS > Access Points > Global Configuration"], 0,
      "Click SECURITY, RADIUS, Authentication, then New..."],
    ["WPA2 Enterprise on the WLC", "When adding a RADIUS server on the WLC, what two items are entered?",
      ["The server's IPv4 address and the shared secret", "The SNMP community and trap port", "The DHCP pool and default router", "The VLAN name and ID"], 0,
      "Enter the IPv4 address of PC-A and the shared secret used between the WLC and the RADIUS server."],
    ["WPA2 Enterprise on the WLC", "A RADIUS server is required for WLANs using which authentication?",
      ["WPA2 Enterprise", "WPA2 Personal (PSK)", "Open authentication", "WEP"], 0,
      "WPA2 Enterprise requires a RADIUS server to verify user credentials."],
    ["WPA2 Enterprise on the WLC", "RADIUS provides AAA services. What does AAA stand for?",
      ["Authentication, Authorization, and Accounting", "Access, Assignment, and Auditing", "Association, Authentication, and Acknowledgment", "Advanced AES Algorithm"], 0,
      "The admin uses RADIUS for authentication, authorization, and accounting (AAA) services."],
    ["WPA2 Enterprise on the WLC", "What does each WLAN configured on the WLC need?",
      ["Its own virtual interface", "Its own physical port", "Its own RADIUS server", "Its own SNMP community"], 0,
      "Each WLAN configured on the WLC needs its own virtual interface."],
    ["WPA2 Enterprise on the WLC", "How many physical data ports does the WLC in the module have?",
      ["Five", "Two", "Eight", "Twenty-four"], 0,
      "The WLC has five physical data ports that can support multiple WLANs and virtual interfaces."],
    ["WPA2 Enterprise on the WLC", "What is the WLC menu path to create a new VLAN interface?",
      ["CONTROLLER > Interfaces > New...", "WLANs > Go", "Internal DHCP Server > DHCP Scope > New...", "SECURITY > AAA"], 0,
      "Step 1: Click CONTROLLER > Interfaces > New..."],
    ["WPA2 Enterprise on the WLC", "In the example, what IPv4 address and default gateway were given to the WLC vlan5 interface?",
      ["192.168.5.254/24 with default gateway 192.168.5.1", "192.168.5.1/24 with gateway 192.168.5.254", "192.168.200.254/24 with gateway 192.168.200.1", "192.168.5.5/24 with gateway 192.168.5.254"], 0,
      "vlan5 interface = 192.168.5.254/24, default gateway 192.168.5.1. The WLC G1 interface is Port Number 1."],
    ["WPA2 Enterprise on the WLC", "In the vlan5 example, what is the primary DHCP server address?",
      ["192.168.5.1 — the default gateway router enabled as a DHCP server", "192.168.5.254 — the WLC itself", "172.16.1.254 — PC-A", "192.168.200.3 — the AP"], 0,
      "The primary DHCP server is 192.168.5.1, the default gateway router."],
    ["WPA2 Enterprise on the WLC", "What is the correct order of VLAN interface configuration on the WLC?",
      ["Create interface → VLAN name & ID → port & address → DHCP server → Apply & Confirm → Verify", "VLAN name & ID → Create interface → DHCP server → port → Verify → Apply", "DHCP server → Create interface → Verify → Apply → port → VLAN ID", "Create interface → DHCP server → VLAN name → Verify → port → Apply"], 0,
      "Six steps: create, name/ID, port & interface address, DHCP server address, apply & confirm, verify."],
    ["WPA2 Enterprise on the WLC", "What is the WLC menu path to create a new DHCP scope?",
      ["Internal DHCP Server > DHCP Scope > New...", "CONTROLLER > Interfaces > New...", "MANAGEMENT > SNMP > New...", "WLANs > Security > AAA Servers"], 0,
      "Click Internal DHCP Server > DHCP Scope > New..."],
    ["WPA2 Enterprise on the WLC", "In the example, the Wireless_Management DHCP scope uses which pool and default router?",
      ["192.168.200.240–.249, default router 192.168.200.1", "192.168.5.1–.254, default router 192.168.5.254", "192.168.200.1–.10, default router 192.168.200.254", "172.16.1.240–.249, default router 172.16.1.1"], 0,
      "Pool 192.168.200.240/24 to .249, default router 192.168.200.1, then Enabled and Apply."],
    ["WPA2 Enterprise on the WLC", "By default, newly created WLANs on the WLC use which security?",
      ["WPA2 with AES", "WPA with TKIP", "WEP with RC4", "Open authentication"], 0,
      "All newly created WLANs on the WLC use WPA2 with AES by default."],
    ["WPA2 Enterprise on the WLC", "What is the default key management protocol used to communicate with the RADIUS server?",
      ["802.1X", "PSK", "SAE", "CAPWAP"], 0,
      "802.1X is the default key management protocol used with the RADIUS server."],
    ["WPA2 Enterprise on the WLC", "Which WLAN tab do you use to select the RADIUS server that authenticates WLAN users?",
      ["AAA Servers", "General", "QoS", "Advanced"], 0,
      "Click the AAA Servers tab and select the RADIUS server configured earlier."],
    ["WPA2 Enterprise on the WLC", "When creating the WPA2 Enterprise WLAN for VLAN 5, which WLAN ID was chosen?",
      ["5", "1", "10", "200"], 0,
      "Enter the profile name and SSID, choose an ID of 5, and click Apply."],

    ["Troubleshoot WLAN Issues", "A common and efficient troubleshooting methodology is based on what, and has how many steps?",
      ["The scientific method — six steps", "The OSI model — seven steps", "The TCP/IP model — four steps", "The CSMA/CA process — five steps"], 0,
      "Troubleshooting follows a systematic approach based on the scientific method with six main steps."],
    ["Troubleshoot WLAN Issues", "What is the FIRST step of the troubleshooting process?",
      ["Identify the problem", "Establish a theory of probable causes", "Document findings", "Test the theory"], 0,
      "Step 1: Identify the problem — a conversation with the user is often very helpful."],
    ["Troubleshoot WLAN Issues", "Which troubleshooting step comes right after 'Establish a theory of probable causes'?",
      ["Test the theory to determine the cause", "Identify the problem", "Verify full system functionality", "Document findings, actions, and outcomes"], 0,
      "Identify → Theory → Test → Plan & implement → Verify & prevent → Document."],
    ["Troubleshoot WLAN Issues", "What is the FINAL step of the troubleshooting process?",
      ["Document findings, actions, and outcomes", "Verify full system functionality", "Establish a plan of action", "Identify the problem"], 0,
      "Documenting is the final step and is very important for future reference."],
    ["Troubleshoot WLAN Issues", "Which step includes implementing preventive measures?",
      ["Verify full system functionality and implement preventive measures", "Establish a theory of probable causes", "Identify the problem", "Test the theory"], 0,
      "After correcting the problem, verify full functionality and, if applicable, implement preventive measures."],
    ["Troubleshoot WLAN Issues", "A wireless client is not connecting. Which command confirms the network configuration on the PC?",
      ["ipconfig", "show ip route", "show running-config", "traceroute"], 0,
      "Confirm the network configuration on the PC using the ipconfig command."],
    ["Troubleshoot WLAN Issues", "The client's wireless NIC is working but it still cannot connect. What should you check next?",
      ["The security mode and encryption settings on the client", "The OSPF metric", "The router's banner motd", "The SNMP community"], 0,
      "If the wireless NIC works, check the security mode and encryption settings on the client."],
    ["Troubleshoot WLAN Issues", "The PC is operational but the wireless connection performs poorly. What should you check? (Choose three.)",
      ["Is the PC out of the planned coverage area (BSA)?", "The channel settings on the wireless client", "Interference in the 2.4 GHz band", "The administrative distance of static routes", "The RADIUS accounting port"], [0, 1, 2],
      "Check coverage (BSA), channel settings, and 2.4 GHz interference."],
    ["Troubleshoot WLAN Issues", "Which two approaches optimize and increase the bandwidth of 802.11 dual-band routers and APs? (Choose two.)",
      ["Upgrade your wireless clients", "Split the traffic between 2.4 GHz and 5 GHz", "Enable SSID cloaking", "Use WEP for faster encryption"], [0, 1],
      "Upgrade older clients or split the traffic between bands."],
    ["Troubleshoot WLAN Issues", "Why can older 802.11b, 802.11g, and even 802.11n devices hurt WLAN performance?",
      ["They can slow the entire WLAN", "They cause rogue AP alerts", "They disable DTLS", "They force NAT off"], 0,
      "Older devices can slow the entire WLAN; all devices should support the same highest acceptable standard."],
    ["Troubleshoot WLAN Issues", "Why is the 5 GHz band ideal for streaming multimedia?",
      ["It is much less crowded and has more channels, so the channel is likely interference-free", "It has longer range than 2.4 GHz", "It is the only band that supports WPA2", "It uses FHSS"], 0,
      "5 GHz is less crowded and has more channels."],
    ["Troubleshoot WLAN Issues", "By default, dual-band routers use the same network name on both bands. What is the simplest way to segment the traffic?",
      ["Rename one of the wireless networks", "Disable the 5 GHz radio", "Enable MAC filtering", "Use port triggering"], 0,
      "The simplest way to segment traffic is to rename one of the wireless networks."],
    ["Troubleshoot WLAN Issues", "Which helps improve the range of a wireless network? (Choose two.)",
      ["Keep the router/AP location free of obstructions such as furniture and tall appliances", "Use a Wi-Fi Range Extender or Powerline wireless technology", "Enable SSID cloaking", "Switch to open authentication"], [0, 1],
      "Remove obstructions; if needed, use a Wi-Fi Range Extender or Powerline."],
    ["Troubleshoot WLAN Issues", "On a Cisco 3504 WLC, where do you pre-download the AP firmware image?",
      ["WIRELESS > Access Points > Global Configuration > AP Image Pre-download", "MANAGEMENT > SNMP > Trap Receivers", "CONTROLLER > Interfaces", "SECURITY > RADIUS > Authentication"], 0,
      "Click WIRELESS > Access Points > Global Configuration and scroll to AP Image Pre-download."],
    ["Troubleshoot WLAN Issues", "Why should you periodically check routers and APs for updated firmware?",
      ["Releases may contain fixes for common problems and security vulnerabilities", "Firmware resets the default password to admin", "It changes the channel to 1, 6, or 11", "It is required to enable NAT"], 0,
      "Firmware releases may fix common problems and security vulnerabilities."],
    ["Troubleshoot WLAN Issues", "When troubleshooting a WLAN, which process is recommended?",
      ["A process of elimination", "Replacing all devices immediately", "Starting with the RADIUS server", "Disabling security first"], 0,
      "When troubleshooting a WLAN, a process of elimination is recommended."]
  ],

  14: [
    ["Path Determination", "What are the two primary functions of a router? (Choose two.)",
      ["Determine the best path to forward packets", "Forward packets toward their destination", "Assign MAC addresses to hosts", "Provide wireless access to clients"], [0, 1],
      "A router determines the best path using its routing table and forwards packets toward their destination."],
    ["Path Determination", "The best path in the routing table is also known as what?",
      ["The longest match", "The shortest prefix", "The default route", "The lowest AD"], 0,
      "The best path is the longest match — the most far-left matching bits with the destination IP."],
    ["Path Determination", "A packet is destined to 172.16.0.10. The routing table has 172.16.0.0/12, 172.16.0.0/18 and 172.16.0.0/26. Which route is used?",
      ["172.16.0.0/26", "172.16.0.0/12", "172.16.0.0/18", "The default route"], 0,
      "All three match, but /26 has the greatest number of matching far-left bits — the longest match."],
    ["Path Determination", "A packet is destined to 2001:db8:c000::99. Routes: 2001:db8:c000::/40, 2001:db8:c000::/48, 2001:db8:c000:5555::/64. Which is the longest match?",
      ["2001:db8:c000::/48", "2001:db8:c000::/40", "2001:db8:c000:5555::/64", "None of them match"], 0,
      "/40 and /48 match; /48 is longest. The /64 is not a match because it requires 64 matching bits."],
    ["Path Determination", "In the IPv6 longest match example, why is 2001:db8:c000:5555::/64 NOT a match?",
      ["Its /64 prefix requires 64 matching bits, which the destination does not have", "IPv6 does not support /64", "It has a higher AD", "It is a default route"], 0,
      "The /64 prefix requires 64 matching bits."],
    ["Path Determination", "What does the prefix length of a route determine?",
      ["The minimum number of far-left bits that must match the packet's destination IP", "The administrative distance", "The metric of the route", "The number of hops"], 0,
      "The prefix length indicates the minimum number of far-left bits that must match."],
    ["Path Determination", "When is a directly connected network added to the routing table?",
      ["When a local interface is configured with an IP address and subnet mask and is active (up and up)", "When a static route is configured", "When OSPF learns it", "When the router reboots"], 0,
      "Directly connected networks are added when an interface has an IP/prefix and is up and up."],
    ["Path Determination", "Routers learn about remote networks in which two ways? (Choose two.)",
      ["Static routes", "Dynamic routing protocols", "ARP requests", "CDP advertisements"], [0, 1],
      "Remote networks are learned through manually configured static routes and dynamic routing protocols."],
    ["Path Determination", "A default route has what prefix length, and what is it sometimes called?",
      ["/0 — the gateway of last resort", "/32 — the local route", "/128 — the host route", "/24 — the parent route"], 0,
      "A default route has a /0 prefix; no bits need to match. It is sometimes called the gateway of last resort."],
    ["Path Determination", "Which IPv4 and IPv6 entries represent a default route?",
      ["0.0.0.0/0 and ::/0", "255.255.255.255/32 and FF00::/8", "127.0.0.1/8 and ::1/128", "0.0.0.0/32 and ::/128"], 0,
      "Default route: IPv4 0.0.0.0/0, IPv6 ::/0."],

    ["Packet Forwarding", "What does a router do after the data link frame with an encapsulated IP packet arrives on the ingress interface?",
      ["Examines the destination IP address and consults its IP routing table", "Immediately floods the frame", "Checks the source MAC in its CAM table", "Sends an SNMP trap"], 0,
      "Step 2: The router examines the destination IP address in the packet header and consults its routing table."],
    ["Packet Forwarding", "What happens to a packet if there is no match in the routing table and no default route?",
      ["The packet is dropped", "It is flooded out all interfaces", "It is sent back to the source", "It is forwarded to the RADIUS server"], 0,
      "No match and no default route = the packet is dropped."],
    ["Packet Forwarding", "After determining the best path, which actions can a router take? (Choose three.)",
      ["Forward to a device on a directly connected network", "Forward to a next-hop router", "Drop the packet", "Convert it into a CAPWAP frame", "Store it in NVRAM"], [0, 1, 2],
      "A router can forward to a directly connected device, forward to a next-hop router, or drop the packet."],
    ["Packet Forwarding", "When forwarding to a remote network over Ethernet, which IP address does the router look up in its ARP table or neighbor cache?",
      ["The IP address of the next-hop router", "The destination IP address of the packet", "The source IP address of the packet", "Its own loopback address"], 0,
      "For a remote network, the router searches for the next-hop router's IP, not the packet's destination IP."],
    ["Packet Forwarding", "Which process is used to determine the destination MAC address for an IPv6 packet on Ethernet?",
      ["ICMPv6 Neighbor Discovery", "ARP", "CDP", "DHCPv6 only"], 0,
      "IPv4 uses ARP; IPv6 uses ICMPv6 Neighbor Discovery."],
    ["Packet Forwarding", "Which data link frame formats could be used on a serial link?",
      ["PPP or HDLC", "Ethernet II only", "802.11 only", "CAPWAP"], 0,
      "A serial link could use Point-to-Point (PPP), High-Level Data Link Control (HDLC), or another Layer 2 protocol."],
    ["Packet Forwarding", "What is the primary responsibility of the packet forwarding function?",
      ["Encapsulate packets in the appropriate data link frame type for the outgoing interface", "Build the routing table", "Authenticate users", "Assign IP addresses"], 0,
      "Packet forwarding encapsulates packets in the right Layer 2 frame for the exit interface."],
    ["Packet Forwarding", "Which forwarding mechanism has the CPU match the destination for EVERY packet, even if the destination is the same?",
      ["Process switching", "Fast switching", "Cisco Express Forwarding (CEF)", "Equal cost load balancing"], 0,
      "Process switching sends every packet to the control plane CPU."],
    ["Packet Forwarding", "Which forwarding mechanism stores next-hop information in a cache and reuses it without CPU intervention for later packets?",
      ["Fast switching", "Process switching", "CEF", "Static routing"], 0,
      "Fast switching uses a fast-switching cache; the first packet is process-switched, then cached."],
    ["Packet Forwarding", "Which is the most recent and default Cisco IOS packet-forwarding mechanism?",
      ["Cisco Express Forwarding (CEF)", "Process switching", "Fast switching", "Store-and-forward"], 0,
      "CEF builds a Forwarding Information Base (FIB) and an adjacency table."],
    ["Packet Forwarding", "CEF builds which two structures?",
      ["A Forwarding Information Base (FIB) and an adjacency table", "A CAM table and a MAC table", "A fast-switching cache and an ARP cache", "A DHCP scope and a NAT table"], 0,
      "CEF builds a FIB and an adjacency table."],
    ["Packet Forwarding", "How are CEF table entries triggered, unlike fast switching?",
      ["They are change-triggered (e.g., topology changes), not packet-triggered", "They are packet-triggered", "They are rebuilt every 30 seconds", "They are triggered by SNMP traps"], 0,
      "CEF entries are change-triggered; fast switching entries are packet-triggered."],

    ["Basic Router Configuration", "Which command encrypts all plaintext passwords in the configuration?",
      ["service password-encryption", "enable secret class", "password cisco", "login"], 0,
      "service password-encryption encrypts plaintext passwords in the configuration."],
    ["Basic Router Configuration", "Which command enables IPv6 routing on a Cisco router?",
      ["ipv6 unicast-routing", "ipv6 enable", "ip routing ipv6", "ipv6 address fe80::1 link-local"], 0,
      "ipv6 unicast-routing enables the router to forward IPv6 packets."],
    ["Basic Router Configuration", "Which command saves the running configuration to NVRAM?",
      ["copy running-config startup-config", "copy startup-config running-config", "write erase", "show running-config"], 0,
      "copy running-config startup-config saves the configuration."],
    ["Basic Router Configuration", "Which command allows both SSH and Telnet on the VTY lines?",
      ["transport input ssh telnet", "transport output ssh", "login local ssh", "ip ssh telnet"], 0,
      "Under line vty 0 4: transport input ssh telnet."],
    ["Basic Router Configuration", "Which command statically configures an IPv6 link-local address on an interface?",
      ["ipv6 address fe80::1:a link-local", "ipv6 address 2001:db8:acad:1::1/64", "ipv6 unicast-routing", "ipv6 link-local enable"], 0,
      "ipv6 address fe80::1:a link-local configures the link-local address."],
    ["Basic Router Configuration", "Which command activates an interface?",
      ["no shutdown", "shutdown", "interface up", "enable"], 0,
      "no shutdown enables (activates) the interface."],
    ["Basic Router Configuration", "Which are common router verification commands? (Choose three.)",
      ["show ip interface brief", "show ip route", "show interfaces", "ipconfig", "copy running-config startup-config"], [0, 1, 2],
      "Common verification commands: show ip interface brief, show running-config interface, show interfaces, show ip interface, show ip route, ping."],
    ["Basic Router Configuration", "Which filter parameter after the pipe displays all output lines starting from the line that matches the expression?",
      ["begin", "include", "exclude", "section"], 0,
      "begin displays output from the matching line onward."],
    ["Basic Router Configuration", "Which filter parameter displays the entire section that starts with the filtering expression?",
      ["section", "include", "begin", "exclude"], 0,
      "section displays the entire section starting with the expression."],
    ["Basic Router Configuration", "Which filter parameter shows only output lines that match the filtering expression?",
      ["include", "exclude", "begin", "section"], 0,
      "include shows all lines that match; exclude removes lines that match."],
    ["Basic Router Configuration", "To get the IPv6 version of the verification command show ip route, what do you use?",
      ["show ipv6 route", "show ip route v6", "show route ipv6", "show ip6 route"], 0,
      "In each case, replace ip with ipv6."],

    ["IP Routing Table", "What are the three sources of routing table information?",
      ["Directly connected networks, static routes, dynamic routing protocols", "ARP, CDP, DHCP", "NAT, QoS, port forwarding", "BSS, ESS, ad hoc"], 0,
      "Routes come from directly connected networks, static routes and dynamic routing protocols."],
    ["IP Routing Table", "In the routing table, what does the code L identify?",
      ["The address assigned to a router interface (local route)", "A directly connected network", "A static route", "An OSPF route"], 0,
      "L = local; C = connected; S = static; O = OSPF; * = candidate default."],
    ["IP Routing Table", "In the routing table, what does the code C identify?",
      ["A directly connected network", "A local interface address", "A candidate default route", "A route learned via RIP"], 0,
      "C identifies a directly connected network."],
    ["IP Routing Table", "In the routing table, what does the code O identify?",
      ["A network dynamically learned via OSPF", "A static route", "An external BGP route", "An outgoing interface"], 0,
      "O identifies a dynamically learned network using OSPF."],
    ["IP Routing Table", "In the routing table, what does an asterisk (*) indicate?",
      ["The route is a candidate for a default route", "The route is a local route", "The route is down", "The route was learned via EIGRP"], 0,
      "* means the route is a candidate default route."],
    ["IP Routing Table", "Which is a routing table principle?",
      ["Every router makes its decision alone, based on its own routing table", "All routers share one routing table", "Routing information about a path always provides return information", "A router knows the routes of its neighbors"], 0,
      "Each router decides alone; tables differ between routers; path info does not provide return info."],
    ["IP Routing Table", "R1 knows how to forward a packet to PC1. Does that mean it knows how to route return packets to PC3's network?",
      ["No — routing information about a path does not provide return routing information", "Yes — routing is always symmetrical", "Yes — if CEF is enabled", "Only if the AD is 0"], 0,
      "Routing information about a path does not provide return routing information."],
    ["IP Routing Table", "In O 10.0.4.0/24 [110/50] via 10.0.3.2, 00:24:22, Serial0/1/1 — what is 110?",
      ["Administrative distance", "Metric", "Hop count", "Route timestamp"], 0,
      "[AD/metric] → 110 is the AD (OSPF), 50 is the metric."],
    ["IP Routing Table", "In O 10.0.4.0/24 [110/50] via 10.0.3.2, 00:24:22, Serial0/1/1 — what is 50?",
      ["Metric", "Administrative distance", "Prefix length", "Exit interface number"], 0,
      "50 is the metric — the value assigned to reach the remote network."],
    ["IP Routing Table", "In O 10.0.4.0/24 [110/50] via 10.0.3.2, 00:24:22, Serial0/1/1 — what is 10.0.3.2?",
      ["Next-hop address", "Destination network", "Exit interface", "Local address"], 0,
      "via 10.0.3.2 is the next-hop router's IP address."],
    ["IP Routing Table", "In O 10.0.4.0/24 [110/50] via 10.0.3.2, 00:24:22, Serial0/1/1 — what is 00:24:22?",
      ["Route timestamp — time since the route was learned", "Metric", "Uptime of the router", "Hold-down timer"], 0,
      "The route timestamp shows how much time has passed since the route was learned."],
    ["IP Routing Table", "What does a lower administrative distance indicate?",
      ["A more trustworthy (preferred) route source", "A slower link", "More hops", "A less preferred route"], 0,
      "AD = trustworthiness of the route source. Lower AD is preferred."],
    ["IP Routing Table", "What does a lower metric indicate?",
      ["A preferred route", "A less trustworthy source", "A longer path", "A default route"], 0,
      "Metric: lower values indicate preferred routes."],
    ["IP Routing Table", "What prefix lengths do local routes use?",
      ["/32 for IPv4 and /128 for IPv6", "/24 for IPv4 and /64 for IPv6", "/0 for both", "/30 for IPv4 and /127 for IPv6"], 0,
      "Local routes use /32 (IPv4) and /128 (IPv6), so all bits must match."],
    ["IP Routing Table", "What is the purpose of a local route (L)?",
      ["To efficiently determine when a packet is for the interface itself instead of needing to be forwarded", "To provide a default gateway", "To load balance traffic", "To advertise the network to OSPF"], 0,
      "Local routes let the router quickly identify packets destined to itself."],
    ["IP Routing Table", "Which is TRUE about static routes?",
      ["They are manually configured and not automatically updated if the topology changes", "They automatically adapt to topology changes", "They use CPU and bandwidth to exchange updates", "They are learned from OSPF"], 0,
      "Static routes define an explicit path and must be manually reconfigured when topology changes."],
    ["IP Routing Table", "What is a stub network?",
      ["A network accessed by a single route, where the router has only one neighbor", "A network with multiple equal cost paths", "A network using only IPv6", "A network learned through BGP"], 0,
      "A stub network is accessed by a single route; the router has only one neighbor."],
    ["IP Routing Table", "IPv6 routing protocols use which address of the next-hop router?",
      ["Its link-local address", "Its global unicast address", "Its MAC address", "Its loopback address"], 0,
      "IPv6 routing protocols use the link-local address of the next-hop router (e.g., via FE80::2:C)."],
    ["IP Routing Table", "In an IPv4 routing table, what is an indented entry called?",
      ["A child route", "A parent route", "A default route", "A summary route"], 0,
      "An indented entry is a child route — a subnet of a classful address."],
    ["IP Routing Table", "In an IPv4 routing table, the classful network shown above a subnet, less indented and without a source code, is called what?",
      ["A parent route", "A child route", "A local route", "A floating static route"], 0,
      "That less-indented classful entry is the parent route."],
    ["IP Routing Table", "Why are directly connected networks always shown as child routes?",
      ["Because the interface's local address is always entered in the routing table as a /32", "Because they have an AD of 0", "Because they use OSPF", "Because they are classful"], 0,
      "The local address is entered as a /32, so directly connected networks are always indented."],
    ["IP Routing Table", "How is the IPv6 routing table structured compared to IPv4?",
      ["Every IPv6 entry is formatted and aligned the same way — no classful structure", "It uses parent and child routes", "It is classful like IPv4", "It only shows static routes"], 0,
      "Classful addressing was never part of IPv6, so its routing table is straightforward."],
    ["IP Routing Table", "What is the administrative distance of a directly connected route?",
      ["0", "1", "90", "110"], 0,
      "Directly connected = 0, Static = 1."],
    ["IP Routing Table", "What is the administrative distance of a static route?",
      ["1", "0", "20", "120"], 0,
      "Static route AD = 1."],
    ["IP Routing Table", "What is the administrative distance of OSPF?",
      ["110", "90", "120", "115"], 0,
      "OSPF AD = 110 (see [110/50] in the routing table)."],
    ["IP Routing Table", "What is the administrative distance of RIP?",
      ["120", "110", "90", "170"], 0,
      "RIP AD = 120."],
    ["IP Routing Table", "What is the administrative distance of internal EIGRP?",
      ["90", "170", "110", "5"], 0,
      "Internal EIGRP = 90, External EIGRP = 170, EIGRP summary = 5."],
    ["IP Routing Table", "What are the ADs of External BGP and Internal BGP?",
      ["External BGP 20, Internal BGP 200", "External BGP 200, Internal BGP 20", "Both 20", "Both 110"], 0,
      "eBGP = 20, iBGP = 200."],
    ["IP Routing Table", "What is the administrative distance of IS-IS?",
      ["115", "110", "120", "100"], 0,
      "IS-IS AD = 115."],
    ["IP Routing Table", "A router learns 10.1.1.0/24 from OSPF, RIP, and internal EIGRP. Which route is installed?",
      ["The internal EIGRP route (AD 90)", "The OSPF route (AD 110)", "The RIP route (AD 120)", "All three are installed"], 0,
      "A network can appear only once; the source with the lowest AD (EIGRP 90) wins."],

    ["Static and Dynamic Routing", "Are static and dynamic routing mutually exclusive?",
      ["No — most networks use a combination of both", "Yes — a router can use only one", "Yes — static disables dynamic", "Only on IPv6 routers"], 0,
      "Static and dynamic routing are not mutually exclusive."],
    ["Static and Dynamic Routing", "Static routes are commonly used in which scenarios? (Choose three.)",
      ["As a default route forwarding packets to a service provider", "For routing between stub networks", "When the admin wants to explicitly define the path", "In large networks with frequent topology changes", "For automatic scalability as networks grow"], [0, 1, 2],
      "Static: default route to ISP, routes outside the routing domain, explicitly defined paths, stub networks."],
    ["Static and Dynamic Routing", "Dynamic routing protocols are commonly used in which scenarios? (Choose three.)",
      ["Networks with more than just a few routers", "When topology changes require automatically finding another path", "For scalability as the network grows", "Routing between stub networks only", "As the only route to a service provider"], [0, 1, 2],
      "Dynamic: many routers, automatic rerouting on topology change, scalability."],
    ["Static and Dynamic Routing", "Which routing type has configuration complexity that increases with network size?",
      ["Static routing", "Dynamic routing", "Both equally", "Neither"], 0,
      "Static config complexity increases with network size; dynamic is independent of network size."],
    ["Static and Dynamic Routing", "Which routing type uses CPU, memory, and link bandwidth?",
      ["Dynamic routing", "Static routing", "Directly connected routing", "Default routing"], 0,
      "Dynamic routing uses CPU, memory and bandwidth; static needs no additional resources."],
    ["Static and Dynamic Routing", "For which routing type is security inherent?",
      ["Static routing", "Dynamic routing", "OSPF only", "BGP only"], 0,
      "Static: security is inherent. Dynamic: security must be configured."],
    ["Static and Dynamic Routing", "Which routing type automatically adapts to topology changes?",
      ["Dynamic routing", "Static routing", "Default routes", "Local routes"], 0,
      "Dynamic routing adapts automatically; static requires administrator intervention."],
    ["Static and Dynamic Routing", "What is the only Exterior Gateway Protocol (EGP)?",
      ["BGP", "OSPF", "EIGRP", "IS-IS"], 0,
      "There is only one EGP: BGP, used between autonomous systems and by ISPs."],
    ["Static and Dynamic Routing", "What are Interior Gateway Protocols (IGPs) used for?",
      ["Exchanging routing information within a routing domain administered by a single organization", "Routing between different autonomous systems on the internet", "Assigning IP addresses", "Managing wireless APs"], 0,
      "IGPs operate within a single organization's routing domain."],
    ["Static and Dynamic Routing", "Which are link-state routing protocols? (Choose two.)",
      ["OSPF", "IS-IS", "RIPv2", "EIGRP", "BGP"], [0, 1],
      "Link-state: OSPF and IS-IS. Distance vector: RIP and EIGRP. Path vector: BGP."],
    ["Static and Dynamic Routing", "Which are distance vector routing protocols? (Choose two.)",
      ["RIPv2", "EIGRP", "OSPFv2", "IS-IS", "BGP-4"], [0, 1],
      "Distance vector: RIPv2/RIPng and EIGRP."],
    ["Static and Dynamic Routing", "Which routing protocol type is BGP?",
      ["Path vector", "Link-state", "Distance vector", "Hybrid IGP"], 0,
      "BGP-4 (IPv4) and BGP-MP (IPv6) are path vector EGPs."],
    ["Static and Dynamic Routing", "What is the IPv6 version of RIP?",
      ["RIPng", "RIPv3", "OSPFv3", "BGP-MP"], 0,
      "RIPng is RIP for IPv6; OSPFv3 is OSPF for IPv6; BGP-MP is BGP for IPv6."],
    ["Static and Dynamic Routing", "When was RIPv1 released, and how early were its algorithms used on ARPANET?",
      ["Released in 1988; algorithms used on ARPANET as early as 1969", "Released in 1969; used on ARPANET in 1988", "Released in 1998; used on ARPANET in 1979", "Released in 2000; used on ARPANET in 1990"], 0,
      "RIPv1 was released in 1988, but some algorithms were used on ARPANET as early as 1969."],
    ["Static and Dynamic Routing", "Which is a purpose of dynamic routing protocols?",
      ["Finding a new best path if the current path is no longer available", "Encrypting user data with AES", "Assigning DHCP addresses", "Disabling unused interfaces"], 0,
      "Purposes: discover remote networks, maintain up-to-date info, choose the best path, find a new best path."],
    ["Static and Dynamic Routing", "What are the main components of dynamic routing protocols? (Choose three.)",
      ["Data structures", "Routing protocol messages", "Algorithm", "Port forwarding rules", "DHCP scopes"], [0, 1, 2],
      "Components: data structures (kept in RAM), routing protocol messages, and algorithms."],
    ["Static and Dynamic Routing", "Where is the routing protocol's data structure information (tables/databases) kept?",
      ["RAM", "NVRAM", "Flash", "ROM"], 0,
      "Routing protocols' tables or databases are kept in RAM."],
    ["Static and Dynamic Routing", "A route offered by a routing protocol is installed in the routing table if what is true?",
      ["There is no other routing source with a lower AD", "It has the highest metric", "It was learned first", "It is a /0 route"], 0,
      "The route is installed if no other source with a lower AD exists for that network."],
    ["Static and Dynamic Routing", "The best path selected by a routing protocol is the path with what?",
      ["The lowest metric", "The highest metric", "The highest AD", "The most hops"], 0,
      "A metric measures distance to a network; the best path has the lowest metric."],
    ["Static and Dynamic Routing", "What is RIP's metric and its maximum?",
      ["Hop count, maximum 15 hops", "Cost based on bandwidth, maximum 255", "Bandwidth and delay, no maximum", "Hop count, maximum 255"], 0,
      "RIP uses hop count; each router adds a hop; maximum of 15 hops."],
    ["Static and Dynamic Routing", "What is OSPF's metric?",
      ["Cost, based on cumulative bandwidth from source to destination", "Hop count", "Slowest bandwidth and delay", "Administrative distance"], 0,
      "OSPF cost: faster links have lower cost."],
    ["Static and Dynamic Routing", "How does EIGRP calculate its metric?",
      ["Based on the slowest bandwidth and delay values (could include load and reliability)", "Hop count only", "Cumulative bandwidth cost only", "AD plus hop count"], 0,
      "EIGRP uses slowest bandwidth and delay, optionally load and reliability."],
    ["Static and Dynamic Routing", "A router has two paths to a destination with equal metrics and uses both equally. What is this called?",
      ["Equal cost load balancing", "Unequal cost load balancing", "Longest match", "Route summarization"], 0,
      "Equal cost load balancing — the routing table lists multiple exit interfaces for one destination."],
    ["Static and Dynamic Routing", "Which routing protocol is the only one that supports unequal cost load balancing?",
      ["EIGRP", "OSPF", "RIP", "IS-IS"], 0,
      "Only EIGRP supports unequal cost load balancing."],
    ["Static and Dynamic Routing", "How is equal cost load balancing enabled with static routes?",
      ["Configure multiple static routes to the same destination using different next-hop routers", "Use a single default route", "Set the AD to 0", "It cannot be done with static routes"], 0,
      "It's automatic with dynamic protocols; with static routes, configure multiple routes with different next hops."]
  ]
};

/* Build the bank */
const BANK = [];
Object.keys(RAW).forEach(m => {
  RAW[m].forEach((r, i) => {
    BANK.push({
      id: `${m}-${i + 1}`,
      m: Number(m),
      t: r[0],
      q: r[1],
      o: r[2],
      a: Array.isArray(r[3]) ? r[3] : [r[3]],
      e: r[4]
    });
  });
});

/* ---------------------------------------------------------
   STUDY NOTES (condensed from the PDFs)
   --------------------------------------------------------- */
const NOTES = {
  12: [
    ["12.1", "Types of Wireless Networks", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Type</th><th>Range</th><th>Standard / Notes</th></tr>
        <tr><td>WPAN</td><td>20–30 ft (6–9 m)</td><td>IEEE 802.15, 2.4 GHz · Bluetooth, Zigbee</td></tr>
        <tr><td>WLAN</td><td>~300 ft</td><td>IEEE 802.11 · 2.4 or 5 GHz</td></tr>
        <tr><td>WMAN</td><td>City / district</td><td>Licensed frequencies</td></tr>
        <tr><td>WWAN</td><td>National / global</td><td>Licensed frequencies</td></tr>
      </table></div>
      <ul style="margin-top:12px">
        <li><b>Bluetooth</b> up to 300 ft (100 m) · <b>BLE</b> = mesh · <b>BR/EDR</b> = point-to-point, audio streaming</li>
        <li><b>WiMAX</b> = IEEE 802.16, up to 30 miles (50 km)</li>
        <li><b>Cellular</b>: GSM (international), CDMA (mainly US) · <b>Satellite</b>: geostationary, clear line of sight, rural</li>
      </ul>`],
    ["12.1", "802.11 Standards", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Standard</th><th>Band</th><th>Key facts</th></tr>
        <tr><td>802.11</td><td>2.4 GHz</td><td>Up to 2 Mb/s</td></tr>
        <tr><td>802.11a</td><td>5 GHz</td><td>Up to 54 Mb/s · NOT interoperable with b/g</td></tr>
        <tr><td>802.11b</td><td>2.4 GHz</td><td>Up to 11 Mb/s · longer range than a, penetrates buildings better</td></tr>
        <tr><td>802.11g</td><td>2.4 GHz</td><td>Up to 54 Mb/s · backward compatible with b</td></tr>
        <tr><td>802.11n</td><td>2.4 & 5 GHz</td><td>150–600 Mb/s · requires MIMO</td></tr>
        <tr><td>802.11ac</td><td>5 GHz</td><td>450 Mb/s – 1.3 Gb/s · up to 8 antennas</td></tr>
        <tr><td>802.11ax</td><td>2.4 & 5 GHz</td><td>High-Efficiency Wireless (HEW) · can use 1 & 7 GHz</td></tr>
      </table></div>
      <ul style="margin-top:12px">
        <li><b>2.4 GHz (UHF)</b>: b/g/n/ax · <b>5 GHz (SHF)</b>: a/n/ac/ax</li>
        <li><b>ITU</b> = radio spectrum & satellite orbits · <b>IEEE</b> = modulation, 802 LAN/MAN · <b>Wi-Fi Alliance</b> = vendor interoperability</li>
      </ul>`],
    ["12.2", "WLAN Components", `<ul>
      <li>No integrated NIC → <b>USB wireless adapter</b></li>
      <li>Home wireless router = <b>Access point + Switch + Router</b></li>
      <li><b>Autonomous AP</b>: standalone, CLI/GUI, managed manually</li>
      <li><b>Controller-based AP (LAP)</b>: uses <b>LWAPP</b> to talk to a <b>WLC</b>, auto-configured</li>
      <li>Antennas: <b>Omnidirectional</b> (360°), <b>Directional</b> (Yagi, parabolic dish), <b>MIMO</b> (up to 8 antennas)</li>
    </ul>`],
    ["12.3", "WLAN Operation", `<ul>
      <li><b>Ad hoc</b> = peer-to-peer, no AP · <b>Infrastructure</b> = uses AP · <b>Tethering</b> = phone personal hotspot</li>
      <li><b>BSS</b> = single AP · <b>ESS</b> = 2+ BSSs joined by wired distribution system</li>
      <li><b>CSMA/CA</b> (half-duplex, can't hear while sending): listen idle → <b>RTS</b> → <b>CTS</b> → (no CTS: wait random time) → transmit → ACK (no ACK = collision, restart)</li>
      <li>Join: <b>Discover → Authenticate → Associate</b></li>
      <li>Agree on: SSID, password, network mode, security mode, channel settings</li>
      <li><b>Passive</b> = AP sends beacon frames · <b>Active</b> = client sends probe request (must know SSID)</li>
    </ul>`],
    ["12.4", "CAPWAP", `<ul>
      <li>IEEE standard: lets a <b>WLC manage multiple APs and WLANs</b>; based on LWAPP + <b>DTLS</b></li>
      <li>UDP ports <b>5246 & 5247</b> · IPv4 IP protocol <b>17</b>, IPv6 IP protocol <b>136</b></li>
      <li><b>AP MAC</b>: beacons/probe responses, ACKs & retransmissions, frame queueing/prioritization, MAC encryption/decryption</li>
      <li><b>WLC MAC</b>: authentication, association/re-association (roaming), frame translation, termination of 802.11 traffic on wired interface</li>
      <li>DTLS: control channel <b>enabled by default</b>; data encryption <b>disabled by default</b> (needs DTLS license)</li>
      <li><b>FlexConnect</b>: control APs over WAN · Connected mode (WLC reachable) / <b>Standalone</b> (WLC unreachable; local switching & auth)</li>
    </ul>`],
    ["12.5", "Channel Management", `<ul>
      <li><b>DSSS</b> = 802.11b · <b>FHSS</b> = original 802.11 (hopping, synced) · <b>OFDM</b> = 802.11a/g/n/ac (sub-channels)</li>
      <li>2.4 GHz: channels <b>22 MHz</b> wide, <b>5 MHz</b> apart · non-overlapping <b>1, 6, 11</b></li>
      <li>5 GHz: <b>24 channels</b>, <b>20 MHz</b> apart · non-overlapping <b>36, 48, 60</b></li>
      <li>Plan by: facility layout, number of bodies/devices, expected data rates, non-overlapping channels & transmit power</li>
    </ul>`],
    ["12.6", "WLAN Threats", `<ul>
      <li>Threats: <b>interception of data, wireless intruders, DoS, rogue APs</b></li>
      <li>DoS causes: misconfigured devices, malicious interference, accidental interference</li>
      <li><b>Rogue AP</b>: unauthorized AP on corporate network · prevent with WLC rogue AP policies + monitoring</li>
      <li><b>Evil twin</b> = MITM using rogue AP with same SSID · defeat by authenticating users / identifying legitimate devices</li>
    </ul>`],
    ["12.7", "Secure WLANs", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Method</th><th>Encryption</th><th>Notes</th></tr>
        <tr><td>WEP</td><td>RC4, static key</td><td>Never use</td></tr>
        <tr><td>WPA</td><td>TKIP</td><td>Key changes per packet</td></tr>
        <tr><td>WPA2</td><td>AES (CCMP)</td><td>Strongest encryption</td></tr>
        <tr><td>WPA3</td><td>—</td><td>Requires PMF, no legacy protocols</td></tr>
      </table></div>
      <ul style="margin-top:12px">
        <li>Early features: <b>SSID cloaking</b> (disable beacon) & <b>MAC filtering</b></li>
        <li><b>Open</b> auth = no password (use VPN) · <b>Shared key</b> = WEP/WPA/WPA2/WPA3</li>
        <li><b>Personal</b> = PSK · <b>Enterprise</b> = RADIUS + 802.1X (EAP)</li>
        <li>RADIUS: UDP <b>1812</b> auth, <b>1813</b> accounting (or 1645/1646) · shared key authenticates AP to RADIUS</li>
        <li>WPA3: Personal = <b>SAE</b> · Enterprise = <b>192-bit</b> suite · Open = <b>OWE</b> · IoT = <b>DPP</b></li>
      </ul>`]
  ],
  13: [
    ["13.1", "Remote Site (Wireless Router)", `<ul>
      <li>Integrated router: switch + internet (<b>WAN</b>) port + wireless · provides security, DHCP, NAT, QoS</li>
      <li>First priority: <b>change default username/password</b> (default often <code>admin</code>)</li>
      <li><b>Network setup</b>: log in → change admin password → log in with new password → change default DHCP IPv4 → renew IP → log in with new IP</li>
      <li><b>Wireless setup</b>: view defaults → network mode (802.11 std) → SSID → channel (no overlap) → security mode → passphrase</li>
      <li><b>Mesh</b>: beyond ~45 m indoors / 90 m outdoors · same settings, <b>different channels</b></li>
      <li><b>NAT</b>: private → public, tracks source ports · <b>QoS</b>: voice/video over email/web</li>
      <li><b>Port forwarding</b> = rule-based · <b>Port triggering</b> = temporary inbound when outbound port range used</li>
    </ul>`],
    ["13.2", "Basic WLAN on the WLC", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Device</th><th>Interface</th><th>IP</th></tr>
        <tr><td>R1</td><td>F0/0</td><td>172.16.1.1/24</td></tr>
        <tr><td>R1</td><td>F0/1.1</td><td>192.168.200.1/24</td></tr>
        <tr><td>WLC</td><td>Management</td><td>192.168.200.254/24</td></tr>
        <tr><td>AP1</td><td>Wired 0</td><td>192.168.200.3/24</td></tr>
        <tr><td>PC-A</td><td>NIC</td><td>172.16.1.254/24</td></tr>
      </table></div>
      <ul style="margin-top:12px">
        <li>LAPs need no initial config; use LWAPP; great when many APs are needed</li>
        <li><b>Network Summary</b> = dashboard (WLANs, APs, clients, rogue APs) · <b>CDP</b> shows AP's switch port</li>
        <li>Cisco 3504: click <b>Advanced</b> (upper right) · WLC ports = <b>trunk ports</b></li>
        <li>Steps: <b>Create → Apply & Enable → Select Interface → Secure → Verify → Monitor → View Clients</b></li>
      </ul>`],
    ["13.3", "WPA2 Enterprise on the WLC", `<ul>
      <li>SNMP traps: <b>MANAGEMENT > SNMP > Trap Receivers > New</b> (community + IP)</li>
      <li>RADIUS: <b>SECURITY > RADIUS > Authentication > New</b> (IP + shared secret) · AAA · required for WPA2 Enterprise</li>
      <li>Each WLAN needs its own <b>virtual interface</b> · WLC has <b>5</b> physical data ports</li>
      <li>VLAN interface: <b>CONTROLLER > Interfaces > New</b> · vlan5 = <b>192.168.5.254/24</b>, GW/DHCP <b>192.168.5.1</b>, port 1</li>
      <li>DHCP scope: <b>Internal DHCP Server > DHCP Scope > New</b> · Wireless_Management pool <b>.240–.249</b>, router 192.168.200.1</li>
      <li>New WLANs default: <b>WPA2 + AES</b>, key mgmt <b>802.1X</b> · pick RADIUS on <b>AAA Servers</b> tab · WLAN ID 5</li>
    </ul>`],
    ["13.4", "Troubleshoot WLAN Issues", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Troubleshooting step</th></tr>
        <tr><td>1</td><td>Identify the problem</td></tr>
        <tr><td>2</td><td>Establish a theory of probable causes</td></tr>
        <tr><td>3</td><td>Test the theory to determine cause</td></tr>
        <tr><td>4</td><td>Establish a plan of action & implement the solution</td></tr>
        <tr><td>5</td><td>Verify full system functionality & implement preventive measures</td></tr>
        <tr><td>6</td><td>Document findings, actions, and outcomes</td></tr>
      </table></div>
      <ul style="margin-top:12px">
        <li>No connectivity: <code>ipconfig</code>, ping wired, reload drivers / new NIC, check security & encryption</li>
        <li>Poor performance: outside BSA? channel settings? 2.4 GHz interference?</li>
        <li>Slow: <b>upgrade clients</b> or <b>split traffic</b> (5 GHz = less crowded, more channels) · rename one SSID to segment</li>
        <li>Range: remove obstructions · Wi-Fi Range Extender or Powerline</li>
        <li>Firmware: <b>WIRELESS > Access Points > Global Configuration > AP Image Pre-download</b></li>
      </ul>`]
  ],
  14: [
    ["14.1", "Path Determination", `<ul>
      <li>Router functions: <b>determine best path</b> & <b>forward packets</b></li>
      <li>Best path = <b>longest match</b> (most far-left matching bits) · e.g. 172.16.0.10 → <b>/26</b> wins over /18, /12</li>
      <li>Directly connected: IP + mask + <b>up/up</b> · Remote: <b>static</b> or <b>dynamic</b></li>
      <li>Default route: <b>/0</b>, gateway of last resort · <code>0.0.0.0/0</code>, <code>::/0</code></li>
    </ul>`],
    ["14.2", "Packet Forwarding", `<ul>
      <li>Frame arrives → check dest IP in routing table → longest match → encapsulate & forward out egress · no match = <b>drop</b></li>
      <li>Remote network: ARP/ND for the <b>next-hop</b> IP (not the destination IP) · IPv6 uses ICMPv6 ND</li>
      <li>Serial frames: <b>PPP</b>, <b>HDLC</b></li>
      <li><b>Process switching</b>: CPU for every packet · <b>Fast switching</b>: cache · <b>CEF</b>: FIB + adjacency table, change-triggered, default</li>
    </ul>`],
    ["14.3", "Basic Router Configuration", `<ul>
      <li><code>enable secret class</code> · <code>service password-encryption</code> · <code>ipv6 unicast-routing</code></li>
      <li><code>line vty 0 4</code> → <code>transport input ssh telnet</code> · <code>no shutdown</code></li>
      <li><code>copy running-config startup-config</code></li>
      <li>Verify: <code>show ip interface brief</code>, <code>show ip route</code>, <code>show interfaces</code>, <code>show ip interface</code>, <code>ping</code> (ip → ipv6)</li>
      <li>Filters after <code>|</code>: <b>section</b>, <b>include</b>, <b>exclude</b>, <b>begin</b></li>
    </ul>`],
    ["14.4", "IP Routing Table", `
      <ul>
        <li>Codes: <b>L</b> local · <b>C</b> connected · <b>S</b> static · <b>O</b> OSPF · <b>*</b> candidate default</li>
        <li>Entry: source, destination, <b>[AD/metric]</b>, next-hop, timestamp, exit interface</li>
        <li>Local routes: <b>/32</b> IPv4, <b>/128</b> IPv6 · IPv6 next-hop = <b>link-local</b></li>
        <li>IPv4 table: <b>child</b> (indented subnet) & <b>parent</b> (classful, no code) · IPv6: no classful structure</li>
        <li>Principles: each router decides alone · tables differ · path info ≠ return path info</li>
      </ul>
      <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
        <tr><th>Route source</th><th>AD</th></tr>
        <tr><td>Directly connected</td><td>0</td></tr>
        <tr><td>Static route</td><td>1</td></tr>
        <tr><td>EIGRP summary route</td><td>5</td></tr>
        <tr><td>External BGP</td><td>20</td></tr>
        <tr><td>Internal EIGRP</td><td>90</td></tr>
        <tr><td>OSPF</td><td>110</td></tr>
        <tr><td>IS-IS</td><td>115</td></tr>
        <tr><td>RIP</td><td>120</td></tr>
        <tr><td>External EIGRP</td><td>170</td></tr>
        <tr><td>Internal BGP</td><td>200</td></tr>
      </table></div>`],
    ["14.5", "Static vs Dynamic Routing", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Feature</th><th>Dynamic</th><th>Static</th></tr>
        <tr><td>Config complexity</td><td>Independent of size</td><td>Increases with size</td></tr>
        <tr><td>Topology changes</td><td>Adapts automatically</td><td>Admin intervention</td></tr>
        <tr><td>Scalability</td><td>Simple to complex</td><td>Simple topologies</td></tr>
        <tr><td>Security</td><td>Must be configured</td><td>Inherent</td></tr>
        <tr><td>Resources</td><td>CPU, memory, bandwidth</td><td>None extra</td></tr>
        <tr><td>Path predictability</td><td>Depends on topology/protocol</td><td>Defined by admin</td></tr>
      </table></div>
      <ul style="margin-top:12px">
        <li><b>IGP</b> = within one organization · <b>EGP</b> = only <b>BGP</b> (between ASes, ISPs)</li>
        <li>Distance vector: RIPv2/RIPng, EIGRP · Link-state: OSPFv2/v3, IS-IS · Path vector: BGP-4/BGP-MP</li>
        <li>RIPv1 1988 · ARPANET 1969</li>
        <li>Components: <b>data structures (RAM)</b>, <b>messages</b>, <b>algorithm</b></li>
        <li>Metrics: RIP = <b>hop count (max 15)</b> · OSPF = <b>cost (bandwidth)</b> · EIGRP = <b>slowest bandwidth + delay</b></li>
        <li><b>Equal cost load balancing</b> · only <b>EIGRP</b> does unequal cost</li>
      </ul>`]
  ]
};


/* ---------------------------------------------------------
   STORAGE
   --------------------------------------------------------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("srwe:" + k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem("srwe:" + k, JSON.stringify(v)); } catch (_) {} }
};

/* ---------------------------------------------------------
   HELPERS
   --------------------------------------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const LETTERS = "ABCDEFGH";

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function fmtTime(s) {
  s = Math.max(0, Math.floor(s));
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
function sameSet(a, b) {
  if (a.length !== b.length) return false;
  const s = new Set(a); return b.every(x => s.has(x));
}
function setNav(active) {
  document.querySelectorAll(".nav a, .nav button").forEach(b => b.classList.toggle("active", b.dataset.nav === active));
}
function closeModal() { $("#modal-root").innerHTML = ""; }
function scrollTop() { window.scrollTo({ top: 0 }); }

/* ---------------------------------------------------------
   STATE
   --------------------------------------------------------- */
let S = null;          // active quiz
let F = null;          // flashcards
let setup = null;      // setup modal
let timerId = null;
let onConfirm = null;

function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

/* ---------------------------------------------------------
   HOME
   --------------------------------------------------------- */
function viewHome() {
  stopTimer(); S = null; setNav("home"); closeModal();
  const best = store.get("best", {});

  const rows = [12, 13, 14].map(m => {
    const M = MODULES[m];
    const count = BANK.filter(q => q.m === m).length;
    const b = best[m];
    return `
    <article class="row">
      <div class="row-num">${m}</div>
      <div class="row-main">
        <h3>${esc(M.title)}</h3>
        <p>${count} questions · ${M.topics.length} topics</p>
      </div>
      <div class="row-score">${b != null ? `<b>${b}%</b><span>best</span>` : `<span>Not taken</span>`}</div>
      <div class="row-actions">
        <button class="link" data-action="notes" data-mod="${m}">Notes</button>
        <button class="link" data-action="flash" data-mod="${m}">Flashcards</button>
        <button class="btn btn-primary" data-action="setup" data-mod="${m}">Start</button>
      </div>
    </article>`;
  }).join("");

  const bAll = best.all;

  app.innerHTML = `
  <section class="view home">
    <header class="page-head">
      <p class="label">Networking 2 · Final Exam Review</p>
      <h1>What do you want to review?</h1>
      <p class="sub">Pick a module to practice, or take the mock exam when you're ready.</p>
    </header>

    <div class="steps">
      <div><span>1</span><em>Read the <b>Notes</b></em></div>
      <div><span>2</span><em>Practice each <b>module</b></em></div>
      <div><span>3</span><em>Take the <b>Mock Exam</b></em></div>
    </div>

    <h2 class="section-title">Modules</h2>
    <div class="list">${rows}</div>

    <h2 class="section-title">Final check</h2>
    <article class="row row-exam">
      <div class="row-num">∑</div>
      <div class="row-main">
        <h3>Mock Exam</h3>
        <p>Mixed questions from all 3 modules · timed · answers shown at the end</p>
      </div>
      <div class="row-score">${bAll != null ? `<b>${bAll}%</b><span>best</span>` : `<span>Not taken</span>`}</div>
      <div class="row-actions">
        <button class="btn btn-primary" data-action="setup" data-mod="all">Start exam</button>
      </div>
    </article>
  </section>`;
  scrollTop();
}

/* ---------------------------------------------------------
   SETUP
   --------------------------------------------------------- */
function openSetup(mod) {
  const isAll = mod === "all";
  setup = { mod, count: isAll ? 30 : 20, mode: isAll ? "exam" : "practice" };
  renderSetup();
}
function setupPool() {
  return setup.mod === "all" ? BANK : BANK.filter(q => q.m === Number(setup.mod));
}
function renderSetup() {
  const isAll = setup.mod === "all";
  const pool = setupPool();
  const counts = isAll ? [20, 30, 50] : [10, 20, "All"];
  const n = setup.count === "All" ? pool.length : Math.min(setup.count, pool.length);
  const title = isAll ? "Mock Exam" : `Module ${setup.mod} · ${MODULES[setup.mod].title}`;

  $("#modal-root").innerHTML = `
  <div class="backdrop" data-action="close-modal">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt">
      <h2 id="mt">${esc(title)}</h2>

      <p class="field-label">How do you want to answer?</p>
      <div class="choice-list">
        <button class="choice" data-set="mode" data-val="practice" aria-pressed="${setup.mode === "practice"}">
          <span class="radio"></span>
          <span><b>Practice</b><small>See the correct answer right after each question.</small></span>
        </button>
        <button class="choice" data-set="mode" data-val="exam" aria-pressed="${setup.mode === "exam"}">
          <span class="radio"></span>
          <span><b>Exam</b><small>Timed (1 min per question). See your results at the end.</small></span>
        </button>
      </div>

      <p class="field-label">Number of questions</p>
      <div class="seg">
        ${counts.map(c => `<button data-set="count" data-val="${c}" aria-pressed="${String(setup.count) === String(c)}">${c === "All" ? `All (${pool.length})` : c}</button>`).join("")}
      </div>

      <div class="modal-foot">
        <button class="btn" data-action="close-modal">Cancel</button>
        <button class="btn btn-primary" data-action="begin">Start ${n} questions</button>
      </div>
    </div>
  </div>`;
}

/* ---------------------------------------------------------
   QUIZ
   --------------------------------------------------------- */
function prep(q) {
  const order = shuffle(q.o.map((_, i) => i));
  return { ...q, o: order.map(i => q.o[i]), a: q.a.map(ai => order.indexOf(ai)).sort((x, y) => x - y) };
}

function startQuiz({ questions, mode, key, label }) {
  closeModal(); stopTimer();
  const qs = questions.map(prep);
  S = {
    key, label, mode, qs,
    idx: 0,
    ans: qs.map(() => []),
    locked: qs.map(() => false),
    start: Date.now(),
    limit: mode === "exam" ? qs.length * 60 : null,
    finished: false,
    last: -1
  };
  if (S.limit) timerId = setInterval(tick, 1000);
  setNav("");
  viewQuiz();
}

function beginFromSetup() {
  const pool = shuffle(setupPool());
  const n = setup.count === "All" ? pool.length : Math.min(setup.count, pool.length);
  startQuiz({
    questions: pool.slice(0, n),
    mode: setup.mode,
    key: String(setup.mod),
    label: setup.mod === "all" ? "Mock Exam" : `Module ${setup.mod} · ${MODULES[setup.mod].title}`
  });
}

const elapsed = () => (Date.now() - S.start) / 1000;

function tick() {
  if (!S || S.finished) return stopTimer();
  const left = S.limit - elapsed();
  const el = $("#timer");
  if (el) { el.textContent = fmtTime(left) + " left"; el.classList.toggle("low", left <= 60); }
  if (left <= 0) finish();
}

function viewQuiz() {
  const i = S.idx, q = S.qs[i], total = S.qs.length;
  const multi = q.a.length > 1;
  const practice = S.mode === "practice";
  const sel = S.ans[i];
  const showResult = practice && S.locked[i];
  const isRight = showResult && sameSet(sel, q.a);
  const enter = S.last !== i; S.last = i;
  const done = practice ? S.locked.filter(Boolean).length : S.ans.filter(a => a.length).length;

  const opts = q.o.map((o, oi) => {
    let cls = "opt";
    let tail = "";
    if (showResult) {
      const isAns = q.a.includes(oi), picked = sel.includes(oi);
      if (isAns) { cls += " is-correct"; tail = `<span class="opt-tag">Correct answer</span>`; }
      else if (picked) { cls += " is-wrong"; tail = `<span class="opt-tag">Your answer</span>`; }
      else cls += " is-dim";
    } else if (sel.includes(oi)) cls += " is-selected";
    return `<button class="${cls}${multi ? " multi" : ""}" data-action="pick" data-i="${oi}" ${showResult ? "disabled" : ""}>
      <span class="opt-key">${LETTERS[oi]}</span><span class="opt-text">${esc(o)}</span>${tail}
    </button>`;
  }).join("");

  const feedback = showResult ? `
    <div class="feedback ${isRight ? "good" : "bad"}">
      <p class="fb-title">${isRight ? "Correct" : "Incorrect"}</p>
      <p>${esc(q.e)}</p>
    </div>` : "";

  let primary;
  if (practice) {
    if (!S.locked[i]) {
      primary = multi
        ? `<button class="btn btn-primary" data-action="check" ${sel.length === q.a.length ? "" : "disabled"}>Check answer</button>`
        : "";
    } else {
      primary = i === total - 1
        ? `<button class="btn btn-primary" data-action="finish">See results</button>`
        : `<button class="btn btn-primary" data-action="next">Next question</button>`;
    }
  } else {
    primary = i === total - 1
      ? `<button class="btn btn-primary" data-action="submit">Submit exam</button>`
      : `<button class="btn btn-primary" data-action="next">Next</button>`;
  }

  const nav = !practice ? `
    <div class="qnav" aria-label="Jump to question">
      ${S.qs.map((_, k) => `<button class="qdot ${S.ans[k].length ? "done" : ""} ${k === i ? "now" : ""}" data-action="jump" data-i="${k}" aria-label="Question ${k + 1}">${k + 1}</button>`).join("")}
    </div>` : "";

  const instruction = showResult ? "" : multi
    ? `<p class="instruction">Select ${q.a.length} answers</p>`
    : `<p class="instruction">Select one answer</p>`;

  app.innerHTML = `
  <section class="quiz">
    <div class="quiz-bar">
      <button class="link" data-action="quit">← Exit</button>
      <span class="quiz-title">${esc(S.label)}</span>
      ${S.limit ? `<span class="timer" id="timer">${fmtTime(S.limit - elapsed())} left</span>` : `<span class="counter">${done} of ${total} answered</span>`}
    </div>
    <div class="progress" role="progressbar" aria-valuenow="${done}" aria-valuemax="${total}"><span style="width:${(done / total) * 100}%"></span></div>

    <div class="qcard ${enter ? "enter" : ""}">
      <p class="qmeta">Question ${i + 1} of ${total} <span>·</span> Module ${q.m} · ${esc(q.t)}</p>
      <h2 class="qtext">${esc(q.q)}</h2>
      ${instruction}
      <div class="opts">${opts}</div>
      ${feedback}
      <div class="qfoot">
        ${!practice ? `<button class="btn" data-action="prev" ${i === 0 ? "disabled" : ""}>Previous</button>` : ""}
        <span class="grow"></span>
        ${primary}
      </div>
    </div>

    ${nav}
    <p class="keys">Keyboard: <kbd>1</kbd>–<kbd>${q.o.length}</kbd> to choose · <kbd>Enter</kbd> to continue</p>
  </section>`;
}

function pick(oi) {
  const i = S.idx, q = S.qs[i];
  if (S.mode === "practice" && S.locked[i]) return;
  const multi = q.a.length > 1;
  let sel = S.ans[i].slice();
  if (multi) {
    if (sel.includes(oi)) sel = sel.filter(x => x !== oi);
    else if (sel.length < q.a.length) sel.push(oi);
  } else sel = [oi];
  S.ans[i] = sel;
  if (S.mode === "practice" && !multi) S.locked[i] = true;
  viewQuiz();
}

function go(d) {
  const n = S.idx + d;
  if (n < 0 || n >= S.qs.length) return;
  S.idx = n; viewQuiz(); scrollTop();
}

function confirmBox(title, text, yesLabel, fn) {
  onConfirm = fn;
  $("#modal-root").innerHTML = `
  <div class="backdrop" data-action="close-modal">
    <div class="modal small" role="alertdialog" aria-modal="true" aria-labelledby="ct">
      <h2 id="ct">${esc(title)}</h2>
      <p class="muted">${esc(text)}</p>
      <div class="modal-foot">
        <button class="btn" data-action="close-modal">Go back</button>
        <button class="btn btn-primary" data-action="confirm">${esc(yesLabel)}</button>
      </div>
    </div>
  </div>`;
}

function submitExam() {
  const left = S.ans.filter(a => !a.length).length;
  if (left) confirmBox("Submit exam?", `${left} question${left > 1 ? "s are" : " is"} still unanswered and will be marked wrong.`, "Submit", finish);
  else finish();
}

function finish() {
  if (!S || S.finished) return;
  stopTimer(); closeModal();
  S.finished = true;
  S.time = elapsed();
  S.score = S.qs.filter((q, i) => sameSet(S.ans[i], q.a)).length;
  S.pct = Math.round((S.score / S.qs.length) * 100);
  if (["12", "13", "14", "all"].includes(S.key)) {
    const best = store.get("best", {});
    if (best[S.key] == null || S.pct > best[S.key]) best[S.key] = S.pct;
    store.set("best", best);
  }
  viewResults("wrong");
}

/* ---------------------------------------------------------
   RESULTS
   --------------------------------------------------------- */
function viewResults(filter) {
  setNav("");
  const total = S.qs.length, wrong = total - S.score;
  if (filter === "wrong" && !wrong) filter = "all";
  const msg = S.pct >= 90 ? "Excellent — you're ready." : S.pct >= 75 ? "Good job — review the misses below." : S.pct >= 50 ? "Getting there — focus on your weak topics." : "Keep going — read the notes, then retry.";

  // topics sorted weakest first
  const by = {};
  S.qs.forEach((q, i) => {
    const k = `${q.m}|${q.t}`;
    (by[k] ||= { m: q.m, t: q.t, c: 0, n: 0 }); by[k].n++;
    if (sameSet(S.ans[i], q.a)) by[k].c++;
  });
  const topics = Object.values(by).sort((a, b) => a.c / a.n - b.c / b.n);
  const topicRows = topics.map(t => {
    const p = Math.round((t.c / t.n) * 100);
    return `<li>
      <span class="t-name">${esc(t.t)} <small>Module ${t.m}</small></span>
      <span class="t-bar"><span class="${p < 50 ? "low" : p < 75 ? "mid" : ""}" style="width:${p}%"></span></span>
      <span class="t-val">${t.c}/${t.n}</span>
    </li>`;
  }).join("");

  const items = S.qs.map((q, i) => ({ q, i, ok: sameSet(S.ans[i], q.a) }))
    .filter(r => filter === "all" || !r.ok);
  const review = items.map(({ q, i, ok }) => `
    <li class="rv ${ok ? "ok" : "no"}">
      <p class="rv-head"><span class="pill ${ok ? "ok" : "no"}">${ok ? "Correct" : "Wrong"}</span> Question ${i + 1} · Module ${q.m}</p>
      <p class="rv-q">${esc(q.q)}</p>
      ${!ok ? `<p class="rv-line"><span>You answered</span>${S.ans[i].length ? S.ans[i].map(a => esc(q.o[a])).join(", ") : "No answer"}</p>` : ""}
      <p class="rv-line good"><span>Correct answer</span>${q.a.map(a => esc(q.o[a])).join(", ")}</p>
      <p class="rv-why">${esc(q.e)}</p>
    </li>`).join("");

  app.innerHTML = `
  <section class="view results">
    <header class="score-head">
      <p class="label">${esc(S.label)}</p>
      <div class="score"><b>${S.pct}%</b><span>${S.score} of ${total} correct</span></div>
      <p class="sub">${msg}</p>
      <div class="btn-row">
        ${wrong ? `<button class="btn btn-primary" data-action="retry-wrong">Practice the ${wrong} I missed</button>` : ""}
        <button class="btn" data-action="retry-all">Try again</button>
        <button class="btn" data-action="home">Back to home</button>
      </div>
      <p class="meta">Time: ${fmtTime(S.time)}</p>
    </header>

    <h2 class="section-title">Score by topic <small>weakest first</small></h2>
    <ul class="topics">${topicRows}</ul>

    <div class="section-title split">
      <h2>Answer review</h2>
      <div class="seg seg-sm">
        <button data-action="filter" data-f="wrong" aria-pressed="${filter === "wrong"}">Wrong only (${wrong})</button>
        <button data-action="filter" data-f="all" aria-pressed="${filter === "all"}">All (${total})</button>
      </div>
    </div>
    <ul class="review">${review || `<li class="empty">No wrong answers. Nice work!</li>`}</ul>
  </section>`;
  scrollTop();
}

/* ---------------------------------------------------------
   FLASHCARDS
   --------------------------------------------------------- */
function viewFlash(mod) {
  stopTimer(); setNav(""); closeModal();
  if (!F || F.mod !== mod) F = { mod, deck: shuffle(BANK.filter(q => q.m === Number(mod))), i: 0, flipped: false };
  const q = F.deck[F.i], total = F.deck.length;

  app.innerHTML = `
  <section class="view flash">
    <div class="quiz-bar">
      <button class="link" data-action="home">← Home</button>
      <span class="quiz-title">Module ${mod} · Flashcards</span>
      <span class="counter">${F.i + 1} of ${total}</span>
    </div>
    <div class="progress"><span style="width:${((F.i + 1) / total) * 100}%"></span></div>

    <button class="card ${F.flipped ? "flipped" : ""}" data-action="flip" aria-label="Flip card">
      <span class="face front">
        <span class="face-label">Question · ${esc(q.t)}</span>
        <span class="face-text">${esc(q.q)}</span>
        <span class="face-hint">Click to show answer</span>
      </span>
      <span class="face back">
        <span class="face-label">Answer</span>
        <span class="face-text">${q.a.map(a => esc(q.o[a])).join("<br>")}</span>
        <span class="face-hint">${esc(q.e)}</span>
      </span>
    </button>

    <div class="btn-row center">
      <button class="btn" data-action="fprev" ${F.i === 0 ? "disabled" : ""}>Previous</button>
      <button class="btn btn-primary" data-action="fnext" ${F.i === total - 1 ? "disabled" : ""}>Next card</button>
    </div>
    <p class="keys">Keyboard: <kbd>Space</kbd> flip · <kbd>←</kbd> <kbd>→</kbd> move</p>
  </section>`;
}
function flashMove(d) {
  const n = F.i + d;
  if (n < 0 || n >= F.deck.length) return;
  F.i = n; F.flipped = false; viewFlash(F.mod);
}

/* ---------------------------------------------------------
   NOTES
   --------------------------------------------------------- */
function viewNotes(mod) {
  stopTimer(); setNav("notes"); closeModal();
  mod = Number(mod) || 12;
  const secs = NOTES[mod].map(([num, title, body]) => `
    <section class="note">
      <h3><span>${num}</span>${esc(title)}</h3>
      <div class="note-body">${body}</div>
    </section>`).join("");

  app.innerHTML = `
  <section class="view notes">
    <header class="page-head">
      <p class="label">Study notes</p>
      <h1>Module ${mod} · ${esc(MODULES[mod].title)}</h1>
    </header>
    <div class="tabs" role="tablist">
      ${[12, 13, 14].map(m => `<button role="tab" data-action="notes" data-mod="${m}" aria-selected="${m === mod}">Module ${m}</button>`).join("")}
    </div>
    ${secs}
    <div class="note-end">
      <p>Done reading? Test yourself.</p>
      <button class="btn btn-primary" data-action="setup" data-mod="${mod}">Practice Module ${mod}</button>
    </div>
  </section>`;
  scrollTop();
}

/* ---------------------------------------------------------
   EVENTS
   --------------------------------------------------------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-action], [data-set]");
  if (!el) return;

  if (el.dataset.set) {
    const k = el.dataset.set, v = el.dataset.val;
    if (k === "mode") setup.mode = v;
    if (k === "count") setup.count = v === "All" ? "All" : Number(v);
    renderSetup();
    return;
  }

  switch (el.dataset.action) {
    case "home": viewHome(); break;
    case "notes": viewNotes(el.dataset.mod); break;
    case "setup": openSetup(el.dataset.mod); break;
    case "begin": beginFromSetup(); break;
    case "close-modal":
      if (el.classList.contains("backdrop") && e.target !== el) return;
      closeModal(); onConfirm = null; break;
    case "confirm": { const f = onConfirm; onConfirm = null; closeModal(); if (f) f(); break; }
    case "pick": pick(Number(el.dataset.i)); break;
    case "check": S.locked[S.idx] = true; viewQuiz(); break;
    case "next": go(1); break;
    case "prev": go(-1); break;
    case "jump": S.idx = Number(el.dataset.i); viewQuiz(); break;
    case "finish": finish(); break;
    case "submit": submitExam(); break;
    case "quit": confirmBox("Exit this quiz?", "Your progress in this quiz will not be saved.", "Exit", viewHome); break;
    case "filter": viewResults(el.dataset.f); break;
    case "retry-wrong": {
      const qs = S.qs.filter((q, i) => !sameSet(S.ans[i], q.a)).map(q => BANK.find(b => b.id === q.id));
      startQuiz({ questions: shuffle(qs), mode: "practice", key: "retry", label: "Practice · Missed questions" });
      break;
    }
    case "retry-all": {
      const qs = S.qs.map(q => BANK.find(b => b.id === q.id));
      startQuiz({ questions: shuffle(qs), mode: S.mode, key: S.key, label: S.label });
      break;
    }
    case "flash": F = null; viewFlash(el.dataset.mod); break;
    case "flip": F.flipped = !F.flipped; $(".card").classList.toggle("flipped", F.flipped); break;
    case "fnext": flashMove(1); break;
    case "fprev": flashMove(-1); break;
  }
});

document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const modal = $("#modal-root .modal");
  if (modal) {
    if (e.key === "Escape") { closeModal(); onConfirm = null; }
    if (e.key === "Enter") { const b = modal.querySelector("[data-action='begin'], [data-action='confirm']"); if (b) { e.preventDefault(); b.click(); } }
    return;
  }

  if ($(".card")) {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); F.flipped = !F.flipped; $(".card").classList.toggle("flipped", F.flipped); }
    else if (e.key === "ArrowRight") flashMove(1);
    else if (e.key === "ArrowLeft") flashMove(-1);
    return;
  }

  if (!S || S.finished || !$(".qcard")) return;
  const q = S.qs[S.idx];
  if (/^[1-8]$/.test(e.key)) {
    const n = Number(e.key) - 1;
    if (n < q.o.length) { e.preventDefault(); pick(n); }
    return;
  }
  if (e.key === "Enter") {
    e.preventDefault();
    const btn = $(".qfoot .btn-primary");
    if (btn && !btn.disabled) btn.click();
  }
  if (S.mode === "exam" && e.key === "ArrowRight") go(1);
  if (S.mode === "exam" && e.key === "ArrowLeft") go(-1);
});

window.addEventListener("beforeunload", e => {
  if (S && !S.finished) { e.preventDefault(); e.returnValue = ""; }
});

viewHome();