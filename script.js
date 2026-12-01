/* =========================================================
   Networking 2 Review — script.js · Modules 12, 13, 14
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
    ["12.1", "Benefits of Wireless", `
      <ul>
        <li>A <b>WLAN (Wireless LAN)</b> is the wireless network you use at home, in offices and on campus.</li>
        <li>WLANs give <b>mobility</b> — you can move around and stay connected.</li>
        <li>Wireless setups <b>adapt quickly</b> to changing needs and new technology.</li>
      </ul>`],
    ["12.1", "Types of Wireless Networks", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Type</th><th>Size / range</th><th>Standard & frequency</th><th>Example</th></tr>
        <tr><td>WPAN</td><td>Short: 20–30 ft (6–9 m), low power</td><td>IEEE 802.15 · 2.4 GHz</td><td>Bluetooth, Zigbee</td></tr>
        <tr><td>WLAN</td><td>Medium: up to ~300 ft</td><td>IEEE 802.11 · 2.4 or 5 GHz</td><td>Wi-Fi at home/school</td></tr>
        <tr><td>WMAN</td><td>Large: a city or district</td><td>Licensed frequencies</td><td>City-wide network</td></tr>
        <tr><td>WWAN</td><td>Very large: national or global</td><td>Licensed frequencies</td><td>Mobile networks</td></tr>
      </table></div>
      <p class="tip"><b>Easy way to remember:</b> P → M → W gets bigger: Personal (you) → Local (building) → Metropolitan (city) → Wide (country/world).</p>`],
    ["12.1", "Wireless Technologies", `
      <ul>
        <li><b>Bluetooth</b> — IEEE WPAN standard for <b>pairing devices</b>, up to 300 ft (100 m).
          <ul>
            <li><b>Bluetooth Low Energy (BLE)</b> — supports <b>mesh</b> topology for large-scale networks of devices.</li>
            <li><b>Bluetooth BR/EDR</b> (Basic Rate/Enhanced Rate) — <b>point-to-point</b>, optimized for <b>audio streaming</b>.</li>
          </ul></li>
        <li><b>WiMAX</b> (Worldwide Interoperability for Microwave Access) — an alternative to wired broadband internet. <b>IEEE 802.16</b>, up to <b>30 miles (50 km)</b>.</li>
        <li><b>Cellular broadband</b> — carries <b>voice and data</b> for phones, cars, tablets, laptops.
          <ul><li><b>GSM</b> (Global System of Mobile) — internationally recognized.</li><li><b>CDMA</b> (Code Division Multiple Access) — mainly used in the US.</li></ul></li>
        <li><b>Satellite broadband</b> — uses a directional dish aimed at a satellite in <b>geostationary orbit</b>. Needs a <b>clear line of sight</b>. Used in <b>rural areas</b> without cable or DSL.</li>
      </ul>`],
    ["12.1", "802.11 Standards", `
      <p>802.11 standards define <b>how radio frequencies are used</b> for wireless links.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Standard</th><th>Frequency</th><th>Speed</th><th>Key point</th></tr>
        <tr><td>802.11</td><td>2.4 GHz</td><td>up to 2 Mb/s</td><td>The original</td></tr>
        <tr><td>802.11a</td><td>5 GHz</td><td>up to 54 Mb/s</td><td><b>Not</b> interoperable with 802.11b/g</td></tr>
        <tr><td>802.11b</td><td>2.4 GHz</td><td>up to 11 Mb/s</td><td>Longer range than 11a, better through walls</td></tr>
        <tr><td>802.11g</td><td>2.4 GHz</td><td>up to 54 Mb/s</td><td><b>Backward compatible</b> with 802.11b</td></tr>
        <tr><td>802.11n</td><td>2.4 & 5 GHz</td><td>150–600 Mb/s</td><td>Needs multiple antennas (<b>MIMO</b>)</td></tr>
        <tr><td>802.11ac</td><td>5 GHz</td><td>450 Mb/s – 1.3 Gb/s</td><td>Up to <b>8 antennas</b></td></tr>
        <tr><td>802.11ax</td><td>2.4 & 5 GHz</td><td>—</td><td><b>High-Efficiency Wireless (HEW)</b>; can use 1 GHz and 7 GHz</td></tr>
      </table></div>`],
    ["12.1", "Radio Frequencies", `
      <ul>
        <li>All wireless devices work inside the <b>electromagnetic spectrum</b>. WLANs use the <b>2.4 GHz</b> and <b>5 GHz</b> bands.</li>
        <li><b>2.4 GHz (UHF)</b> → 802.11 <b>b / g / n / ax</b></li>
        <li><b>5 GHz (SHF)</b> → 802.11 <b>a / n / ac / ax</b></li>
      </ul>
      <p class="tip"><b>Note:</b> n and ax are in <b>both</b> bands.</p>`],
    ["12.1", "Wireless Standards Organizations", `
      <p>Standards make devices from different brands work together (<b>interoperability</b>).</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Organization</th><th>What it does</th></tr>
        <tr><td>ITU</td><td>International Telecommunication Union — <b>regulates radio spectrum and satellite orbits</b></td></tr>
        <tr><td>IEEE</td><td>Specifies <b>how RF is modulated</b> to carry data; maintains the <b>802 LAN/MAN</b> standards</td></tr>
        <tr><td>Wi-Fi Alliance</td><td>Association of <b>vendors</b>; promotes WLANs and improves <b>interoperability</b> of 802.11 products</td></tr>
      </table></div>`],

    ["12.2", "Wireless NICs & Home Router", `
      <ul>
        <li>Laptops, tablets, phones and even cars have a built-in <b>wireless NIC</b> (radio transmitter/receiver).</li>
        <li>No built-in NIC? Use a <b>USB wireless adapter</b>.</li>
        <li>A <b>home wireless router</b> does 3 jobs:
          <ul>
            <li><b>Access point</b> — gives wireless access</li>
            <li><b>Switch</b> — connects wired devices</li>
            <li><b>Router</b> — default gateway to other networks / the internet</li>
          </ul></li>
      </ul>`],
    ["12.2", "Access Points (APs)", `
      <ul>
        <li>Clients use their wireless NIC to <b>discover</b> nearby APs, then <b>associate and authenticate</b>. After that they can use network resources.</li>
        <li><b>Autonomous AP</b> — standalone device, configured by <b>CLI or GUI</b>, works <b>independently</b>, managed <b>manually</b> by the admin.</li>
        <li><b>Controller-based AP</b> (Lightweight AP / <b>LAP</b>) — uses <b>LWAPP</b> to talk to a <b>WLAN controller (WLC)</b>. Each LAP is <b>automatically configured and managed</b> by the WLC.</li>
      </ul>`],
    ["12.2", "Wireless Antennas", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Type</th><th>What it does</th></tr>
        <tr><td>Omnidirectional</td><td><b>360°</b> coverage — best for houses and offices</td></tr>
        <tr><td>Directional</td><td>Focuses the signal in <b>one direction</b> — e.g. <b>Yagi</b>, <b>parabolic dish</b></td></tr>
        <tr><td>MIMO</td><td>Multiple Input Multiple Output — <b>up to 8 antennas</b> to increase bandwidth</td></tr>
      </table></div>`],

    ["12.3", "Topology Modes", `
      <ul>
        <li><b>Ad hoc mode</b> — clients connect <b>peer-to-peer without an AP</b>.</li>
        <li><b>Infrastructure mode</b> — clients connect <b>through an AP</b>.</li>
        <li><b>Tethering</b> — a variation of ad hoc: a phone/tablet with cellular data becomes a <b>personal hotspot</b>.</li>
      </ul>`],
    ["12.3", "BSS and ESS", `
      <ul>
        <li><b>BSS (Basic Service Set)</b> — <b>one AP</b> connects all its clients. Clients in <b>different BSSs cannot communicate</b>.</li>
        <li><b>ESS (Extended Service Set)</b> — <b>two or more BSSs</b> joined by a <b>wired distribution system</b>. Clients in each BSS <b>can</b> communicate through the ESS.</li>
      </ul>`],
    ["12.3", "802.11 Frame Structure", `
      <p>Similar to an Ethernet frame but with <b>more fields</b>.</p>
      <ul>
        <li>Frame = <b>Header + Payload + FCS</b></li>
        <li>Header fields: <b>Frame Control, Duration, Address1, Address2, Address3, Sequence Control, Address4</b></li>
      </ul>`],
    ["12.3", "CSMA/CA", `
      <p>WLANs are <b>half-duplex</b> — a client can't "hear" while sending, so it <b>can't detect collisions</b>. It must <b>avoid</b> them instead: <b>Carrier Sense Multiple Access with Collision Avoidance</b>.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th></tr>
        <tr><td>1</td><td>Listen — is the channel <b>idle</b>?</td></tr>
        <tr><td>2</td><td>Send <b>RTS</b> (Ready to Send) to the AP</td></tr>
        <tr><td>3</td><td>Receive <b>CTS</b> (Clear to Send) from the AP</td></tr>
        <tr><td>4</td><td>No CTS? <b>Wait a random time</b> and start again</td></tr>
        <tr><td>5</td><td><b>Transmit</b> the data</td></tr>
        <tr><td>6</td><td>Every transmission is <b>acknowledged</b>. No ACK = assume a collision → restart</td></tr>
      </table></div>`],
    ["12.3", "Client and AP Association", `
      <ul>
        <li>3 stages: <b>Discover → Authenticate → Associate</b>.</li>
        <li>Client and AP must agree on:
          <ul>
            <li><b>SSID</b> — the network name</li>
            <li><b>Password</b> — to authenticate</li>
            <li><b>Network mode</b> — which 802.11 standard</li>
            <li><b>Security mode</b> — WEP, WPA or WPA2</li>
            <li><b>Channel settings</b> — frequency bands used</li>
          </ul></li>
      </ul>`],
    ["12.3", "Passive vs Active Discovery", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Mode</th><th>Who starts</th><th>How</th></tr>
        <tr><td>Passive</td><td>The <b>AP</b></td><td>AP sends broadcast <b>beacon frames</b> with SSID, supported standards and security settings</td></tr>
        <tr><td>Active</td><td>The <b>client</b></td><td>Client must know the SSID and broadcasts a <b>probe request</b> on multiple channels</td></tr>
      </table></div>`],

    ["12.4", "CAPWAP", `
      <ul>
        <li><b>CAPWAP</b> (Control and Provisioning of Wireless Access Points) — IEEE standard that lets a <b>WLC manage many APs and WLANs</b>.</li>
        <li>Based on <b>LWAPP</b> but adds security with <b>DTLS</b> (Datagram Transport Layer Security).</li>
        <li>Tunnels client traffic between AP and WLC using <b>UDP ports 5246 and 5247</b>.</li>
        <li>Works on IPv4 (<b>IP protocol 17</b>) and IPv6 (<b>IP protocol 136</b>).</li>
      </ul>`],
    ["12.4", "Split MAC Architecture", `
      <p>CAPWAP splits the AP's usual jobs between the <b>AP</b> and the <b>WLC</b>:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>AP does (real-time radio work)</th><th>WLC does (management work)</th></tr>
        <tr><td>Beacons and probe responses</td><td>Authentication</td></tr>
        <tr><td>Packet acknowledgements and retransmissions</td><td>Association and re-association of roaming clients</td></tr>
        <tr><td>Frame queueing and packet prioritization</td><td>Frame translation to other protocols</td></tr>
        <tr><td>MAC layer data encryption and decryption</td><td>Termination of 802.11 traffic on a wired interface</td></tr>
      </table></div>`],
    ["12.4", "DTLS & FlexConnect", `
      <ul>
        <li><b>DTLS</b> secures AP ↔ WLC. <b>Control channel encryption: ON by default</b>. <b>Data encryption: OFF by default</b> — needs a <b>DTLS license</b> on the WLC first.</li>
        <li><b>FlexConnect</b> — lets you configure and control APs over a <b>WAN link</b>. Two modes:
          <ul>
            <li><b>Connected mode</b> — WLC is reachable; WLC does all CAPWAP functions.</li>
            <li><b>Standalone mode</b> — WLC is <b>unreachable</b>; the AP switches client data and authenticates clients <b>locally</b>.</li>
          </ul></li>
      </ul>`],

    ["12.5", "Channel Saturation", `
      <p>Too much demand on one channel = <b>oversaturated</b> = worse quality. Fixes:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Technique</th><th>How it works</th><th>Used by</th></tr>
        <tr><td>DSSS</td><td>Direct-Sequence Spread Spectrum — <b>spreads</b> the signal over a wider band</td><td>802.11b</td></tr>
        <tr><td>FHSS</td><td>Frequency-Hopping Spread Spectrum — rapidly <b>hops</b> between channels (sender & receiver synced)</td><td>Original 802.11</td></tr>
        <tr><td>OFDM</td><td>Orthogonal Frequency-Division Multiplexing — one channel uses many <b>sub-channels</b></td><td>802.11a/g/n/ac</td></tr>
      </table></div>`],
    ["12.5", "Channel Selection", `
      <ul>
        <li><b>2.4 GHz</b>: each channel is <b>22 MHz</b> wide, <b>5 MHz</b> apart. Non-overlapping: <b>1, 6, 11</b>.</li>
        <li><b>5 GHz</b> (802.11a/n/ac): <b>24 channels</b>, each <b>20 MHz</b> apart. Non-overlapping: <b>36, 48, 60</b>.</li>
      </ul>`],
    ["12.5", "Plan a WLAN Deployment", `
      <p>How many users a WLAN supports depends on:</p>
      <ul>
        <li>The <b>geographical layout</b> of the facility</li>
        <li>The <b>number of bodies and devices</b> in a space</li>
        <li>The <b>data rates</b> users expect</li>
        <li>Use of <b>non-overlapping channels</b> by multiple APs and <b>transmit power</b> settings</li>
      </ul>
      <p>When placing APs, the approximate <b>circular coverage area</b> is important.</p>`],

    ["12.6", "WLAN Threats", `
      <ul>
        <li>A WLAN is open to anyone in range with the right credentials. Attacks can come from <b>outsiders, disgruntled employees</b>, or even employees <b>by accident</b>.</li>
        <li>4 main threats: <b>Interception of data</b>, <b>Wireless intruders</b>, <b>DoS attacks</b>, <b>Rogue APs</b>.</li>
      </ul>`],
    ["12.6", "DoS Attacks", `
      <ul>
        <li>Causes: <b>improperly configured devices</b>, a <b>malicious user</b> interfering on purpose, <b>accidental interference</b>.</li>
        <li>Prevention: <b>harden</b> all devices, keep <b>passwords secure</b>, create <b>backups</b>, make config changes <b>off-hours</b>.</li>
      </ul>`],
    ["12.6", "Rogue APs & Man-in-the-Middle", `
      <ul>
        <li><b>Rogue AP</b> — an AP or wireless router connected to the company network <b>without permission</b>. Attackers use it to capture MAC addresses and data, access resources, or launch a <b>MITM</b> attack.</li>
        <li>A <b>personal hotspot</b> can also act as a rogue AP.</li>
        <li>Prevent: configure WLCs with <b>rogue AP policies</b> and use <b>monitoring software</b>.</li>
        <li><b>MITM</b> — hacker sits between two parties to <b>read or change</b> data.</li>
        <li><b>Evil twin AP</b> — a rogue AP using the <b>same SSID</b> as the real one.</li>
        <li>Defeat MITM: first <b>identify legitimate devices</b> (users must be <b>authenticated</b>), then monitor for abnormal devices/traffic.</li>
      </ul>`],

    ["12.7", "SSID Cloaking & MAC Filtering", `
      <ul>
        <li><b>SSID cloaking</b> — turns off the SSID <b>beacon</b>; clients must type the SSID manually.</li>
        <li><b>MAC address filtering</b> — admin <b>permits or denies</b> clients by their physical MAC address.</li>
      </ul>`],
    ["12.7", "Original 802.11 Authentication", `
      <ul>
        <li><b>Open system authentication</b> — <b>no password</b>. Used for free Wi-Fi (cafés, airports, hotels). The <b>client</b> handles security (e.g. a <b>VPN</b>).</li>
        <li><b>Shared key authentication</b> — uses WEP, WPA, WPA2 or WPA3. The password must be <b>pre-shared</b> by both sides.</li>
      </ul>`],
    ["12.7", "Shared Key Methods", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Method</th><th>Encryption</th><th>Remember</th></tr>
        <tr><td>WEP</td><td><b>RC4</b> with a <b>static key</b></td><td>Original. <b>Never use</b></td></tr>
        <tr><td>WPA</td><td><b>TKIP</b></td><td>Wi-Fi Alliance; key <b>changes every packet</b></td></tr>
        <tr><td>WPA2</td><td><b>AES</b></td><td>AES = strongest encryption</td></tr>
        <tr><td>WPA3</td><td>Latest methods</td><td>No legacy protocols; requires <b>PMF</b> (Protected Management Frames)</td></tr>
      </table></div>`],
    ["12.7", "Personal vs Enterprise", `
      <ul>
        <li><b>Personal</b> — home/small office. Users authenticate with a <b>pre-shared key (PSK)</b>. No auth server needed.</li>
        <li><b>Enterprise</b> — needs a <b>RADIUS</b> server. Users authenticate with <b>802.1X</b>, which uses <b>EAP</b>.</li>
        <li>Encryption:
          <ul>
            <li><b>TKIP</b> — used by <b>WPA</b>, supports legacy gear; uses WEP but encrypts the Layer 2 payload.</li>
            <li><b>AES</b> — used by <b>WPA2</b>; uses <b>CCMP</b>, which lets hosts detect if bits were <b>altered</b>.</li>
          </ul></li>
      </ul>`],
    ["12.7", "Enterprise Authentication (RADIUS)", `
      <p>Enterprise mode needs an <b>AAA RADIUS</b> server. You need 3 things:</p>
      <ul>
        <li><b>RADIUS server IP address</b></li>
        <li><b>UDP ports</b> — <b>1812</b> authentication, <b>1813</b> accounting (or <b>1645 / 1646</b>)</li>
        <li><b>Shared key</b> — authenticates the <b>AP with the RADIUS server</b></li>
      </ul>
      <p>User authentication is handled by <b>802.1X</b> (centralized, server-based).</p>`],
    ["12.7", "WPA3", `
      <p>WPA2 is no longer considered secure, so use <b>WPA3</b> when available.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>WPA3 feature</th><th>Uses</th></tr>
        <tr><td>WPA3-Personal</td><td><b>SAE</b> (Simultaneous Authentication of Equals) — stops brute force</td></tr>
        <tr><td>WPA3-Enterprise</td><td>802.1X/EAP + <b>192-bit</b> cryptographic suite</td></tr>
        <tr><td>Open Networks</td><td><b>OWE</b> (Opportunistic Wireless Encryption) — encrypts traffic without a password</td></tr>
        <tr><td>IoT Onboarding</td><td><b>DPP</b> (Device Provisioning Protocol) — quickly adds IoT devices</td></tr>
      </table></div>`]
  ],

  13: [
    ["13.1", "The Wireless Router", `
      <ul>
        <li>Used by <b>remote workers, small branch offices and homes</b>.</li>
        <li>"Integrated" router = a <b>switch</b> (wired clients) + an <b>internet port</b> (labeled "<b>WAN</b>") + <b>wireless</b> components.</li>
        <li>Usually provides <b>WLAN security, DHCP, NAT, QoS</b> and more (depends on the model).</li>
        <li>The cable/DSL <b>modem</b> is usually set up by the <b>service provider</b>.</li>
      </ul>`],
    ["13.1", "Log In to the Router", `
      <ul>
        <li>Routers come <b>preconfigured</b>. Default IPs, usernames and passwords are <b>easy to find online</b> → <b>change them first</b>.</li>
        <li>To open the GUI: open a <b>web browser</b> and type the router's <b>default IP address</b>.</li>
        <li><b>admin</b> is commonly the default username and password.</li>
      </ul>`],
    ["13.1", "Basic Network Setup (in order)", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th></tr>
        <tr><td>1</td><td>Log in to the router from a web browser</td></tr>
        <tr><td>2</td><td>Change the default administrative password</td></tr>
        <tr><td>3</td><td>Log in with the new administrative password</td></tr>
        <tr><td>4</td><td>Change the default DHCP IPv4 addresses</td></tr>
        <tr><td>5</td><td>Renew the IP address</td></tr>
        <tr><td>6</td><td>Log in to the router with the new IP address</td></tr>
      </table></div>`],
    ["13.1", "Basic Wireless Setup (in order)", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th></tr>
        <tr><td>1</td><td>View the WLAN defaults</td></tr>
        <tr><td>2</td><td>Change the <b>network mode</b> (which 802.11 standard)</td></tr>
        <tr><td>3</td><td>Configure the <b>SSID</b></td></tr>
        <tr><td>4</td><td>Configure the <b>channel</b> (no overlapping channels)</td></tr>
        <tr><td>5</td><td>Configure the <b>security mode</b> (Open, WPA, WPA2 Personal, WPA2 Enterprise…)</td></tr>
        <tr><td>6</td><td>Configure the <b>passphrase</b></td></tr>
      </table></div>`],
    ["13.1", "Wireless Mesh Network (WMN)", `
      <ul>
        <li>One router may be enough for a small home/office.</li>
        <li>To go beyond about <b>45 m indoors</b> and <b>90 m outdoors</b>, create a <b>mesh</b>.</li>
        <li>Add APs with the <b>same settings</b> but <b>different channels</b> (prevents interference).</li>
        <li>Manufacturers make mesh setup easy with <b>smartphone apps</b>.</li>
      </ul>`],
    ["13.1", "NAT, QoS and Port Forwarding", `
      <ul>
        <li>The ISP gives the router a <b>public</b> address; the LAN uses <b>private</b> addresses.</li>
        <li><b>NAT</b> translates a private (local) source IPv4 address to a public (global) one — and reverses it for incoming packets.</li>
        <li>NAT lets many devices share <b>one public IPv4</b> by tracking <b>source port numbers</b> for each session.</li>
        <li>If the ISP has <b>IPv6</b>, each device gets its own <b>unique IPv6 address</b>.</li>
        <li><b>QoS</b> — prioritizes time-sensitive traffic (<b>voice, video</b>) over email and web browsing. Some routers prioritize by port.</li>
        <li>Routers <b>block TCP/UDP ports</b> by default to stop unauthorized access.</li>
        <li><b>Port forwarding</b> — a <b>rule-based</b> way to direct traffic between devices on separate networks.</li>
        <li><b>Port triggering</b> — <b>temporarily</b> opens inbound ports to a device, only when a designated port range is used for an <b>outbound</b> request.</li>
      </ul>`],

    ["13.2", "WLC Topology", `
      <ul>
        <li>The AP is <b>controller-based</b> (LAP) — needs <b>no initial configuration</b>; uses <b>LWAPP</b> to talk to the WLC.</li>
        <li>Useful when you need <b>many APs</b> — each new AP is automatically configured and managed by the WLC.</li>
      </ul>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Device</th><th>Interface</th><th>IP address</th></tr>
        <tr><td>R1</td><td>F0/0</td><td>172.16.1.1 /24</td></tr>
        <tr><td>R1</td><td>F0/1.1</td><td>192.168.200.1 /24</td></tr>
        <tr><td>S1</td><td>VLAN 1</td><td>DHCP</td></tr>
        <tr><td>WLC</td><td>Management</td><td>192.168.200.254 /24</td></tr>
        <tr><td>AP1</td><td>Wired 0</td><td>192.168.200.3 /24</td></tr>
        <tr><td>PC-A</td><td>NIC</td><td>172.16.1.254 /24</td></tr>
        <tr><td>PC-B / Laptop</td><td>NIC</td><td>DHCP</td></tr>
      </table></div>`],
    ["13.2", "Using the WLC", `
      <ul>
        <li>Configuring a WLC is like a wireless router, but the WLC <b>controls APs</b> and gives <b>more services and management</b>.</li>
        <li><b>Network Summary</b> page = dashboard: WLANs, APs, active clients, and number of <b>rogue APs and clients</b>.</li>
        <li><b>Access Points</b> menu → AP info. Because <b>CDP</b> is active, the WLC knows the AP is on switch port <b>F0/1</b>.</li>
        <li>The AP is a <b>Cisco Aironet 1815i</b> → you can use the CLI and some IOS commands.</li>
        <li><b>Cisco 3504</b>: click <b>Advanced</b> (upper right) to reach all features.</li>
        <li>WLC ports are like <b>trunk ports</b> — carry many VLANs. Each physical port supports many APs/WLANs; each AP supports many WLANs.</li>
      </ul>`],
    ["13.2", "Basic WLAN Configuration on the WLC (7 steps)", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th><th>What happens</th></tr>
        <tr><td>1</td><td>Create the WLAN</td><td>e.g. SSID <b>Wireless_LAN</b></td></tr>
        <tr><td>2</td><td>Apply and Enable</td><td>Enable it and set WLAN settings</td></tr>
        <tr><td>3</td><td>Select the Interface</td><td>Choose the interface that carries the traffic</td></tr>
        <tr><td>4</td><td>Secure the WLAN</td><td>Use the <b>Security</b> tab</td></tr>
        <tr><td>5</td><td>Verify it's operational</td><td>Check the <b>WLANs</b> menu</td></tr>
        <tr><td>6</td><td>Monitor the WLAN</td><td>Use the <b>Monitor</b> tab (advanced Summary)</td></tr>
        <tr><td>7</td><td>View client details</td><td>Click <b>Clients</b> in the left menu</td></tr>
      </table></div>`],

    ["13.3", "SNMP and RADIUS", `
      <ul>
        <li>PC-A runs <b>SNMP</b> and <b>RADIUS</b> server software.</li>
        <li>The WLC sends all SNMP log messages (<b>traps</b>) to the SNMP server — used to <b>monitor</b> the network.</li>
        <li>RADIUS gives <b>AAA</b> (authentication, authorization, accounting). Users enter a username/password checked by RADIUS. <b>Required for WPA2 Enterprise.</b></li>
        <li><b>SNMP</b>: <b>MANAGEMENT → SNMP → Trap Receivers → New…</b> → enter <b>community name + server IP</b> → Apply.</li>
        <li><b>RADIUS</b>: <b>SECURITY → RADIUS → Authentication → New…</b> → enter <b>server IPv4 + shared secret</b> → Apply.</li>
      </ul>`],
    ["13.3", "New VLAN Interface (VLAN 5)", `
      <ul>
        <li>Each WLAN needs its <b>own virtual interface</b>. The WLC has <b>5 physical data ports</b>.</li>
        <li>New WLAN uses <b>VLAN 5</b>, network <b>192.168.5.0/24</b>.</li>
      </ul>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th><th>Example</th></tr>
        <tr><td>1</td><td>Create interface</td><td><b>CONTROLLER → Interfaces → New…</b></td></tr>
        <tr><td>2</td><td>VLAN name & ID</td><td>name <b>vlan5</b>, ID <b>5</b></td></tr>
        <tr><td>3</td><td>Port & address</td><td>Port <b>1</b> (G1), IP <b>192.168.5.254/24</b>, gateway <b>192.168.5.1</b></td></tr>
        <tr><td>4</td><td>DHCP server</td><td>Primary DHCP <b>192.168.5.1</b> (the router)</td></tr>
        <tr><td>5</td><td>Apply & Confirm</td><td>Apply → OK</td></tr>
        <tr><td>6</td><td>Verify</td><td>Check <b>Interfaces</b> list</td></tr>
      </table></div>`],
    ["13.3", "DHCP Scope", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th><th>Example</th></tr>
        <tr><td>1</td><td>Create scope</td><td><b>Internal DHCP Server → DHCP Scope → New…</b></td></tr>
        <tr><td>2</td><td>Name it</td><td><b>Wireless_Management</b></td></tr>
        <tr><td>3</td><td>Verify</td><td>Click the scope name</td></tr>
        <tr><td>4</td><td>Configure & enable</td><td>Pool <b>192.168.200.240 – .249</b>, default router <b>192.168.200.1</b>, Enabled</td></tr>
        <tr><td>5</td><td>Verify enabled</td><td>Check the DHCP Scopes page</td></tr>
      </table></div>`],
    ["13.3", "WPA2 Enterprise WLAN", `
      <ul>
        <li>New WLANs default to <b>WPA2 with AES</b>; <b>802.1X</b> is the default key management (to talk to RADIUS).</li>
      </ul>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th></tr>
        <tr><td>1</td><td>Create a new WLAN — <b>WLANs</b> tab → <b>Go</b></td></tr>
        <tr><td>2</td><td>Set profile name & SSID, ID <b>5</b> → Apply</td></tr>
        <tr><td>3</td><td>Enable it and choose <b>vlan5</b> as the interface</td></tr>
        <tr><td>4</td><td>Verify <b>AES and 802.1X</b> defaults (Security tab)</td></tr>
        <tr><td>5</td><td>Pick the RADIUS server — <b>AAA Servers</b> tab</td></tr>
        <tr><td>6</td><td>Verify the new WLAN is listed and enabled</td></tr>
      </table></div>`],

    ["13.4", "Troubleshooting Process (6 steps)", `
      <p>Based on the <b>scientific method</b>. Follow it in order:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th><th>In simple terms</th></tr>
        <tr><td>1</td><td>Identify the problem</td><td>Talk to the user</td></tr>
        <tr><td>2</td><td>Establish a theory of probable causes</td><td>List possible causes</td></tr>
        <tr><td>3</td><td>Test the theory to determine cause</td><td>Try quick fixes / research</td></tr>
        <tr><td>4</td><td>Establish a plan of action and implement</td><td>Fix it</td></tr>
        <tr><td>5</td><td>Verify full functionality & preventive measures</td><td>Make sure it works + prevent repeats</td></tr>
        <tr><td>6</td><td>Document findings, actions and outcomes</td><td>Write it down for next time</td></tr>
      </table></div>`],
    ["13.4", "Wireless Client Not Connecting", `
      <ul>
        <li>Check PC config with <b>ipconfig</b>.</li>
        <li>Can it reach the <b>wired</b> network? <b>Ping</b> a known IP.</li>
        <li>Reload drivers or try a different wireless NIC.</li>
        <li>NIC works? Check <b>security mode and encryption</b> settings on the client.</li>
        <li>Connected but slow? Is the PC <b>outside the coverage area (BSA)</b>? Check <b>channel settings</b>. Check for <b>2.4 GHz interference</b>.</li>
        <li>Then: are all devices <b>in place and powered on</b>? Possible <b>physical security</b> issue? Inspect <b>cables and connectors</b>.</li>
        <li>Ping devices including the <b>AP</b>. Still failing? Check the <b>AP and its configuration</b> (and its power status).</li>
      </ul>
      <p class="tip">Use a <b>process of elimination</b>.</p>`],
    ["13.4", "When the Network Is Slow", `
      <ul>
        <li><b>Upgrade wireless clients</b> — old 802.11b/g (even n) devices slow the <b>whole WLAN</b>.</li>
        <li><b>Split the traffic</b> between <b>2.4 GHz</b> and <b>5 GHz</b>:
          <ul>
            <li>2.4 GHz is fine for basic, non-time-sensitive internet.</li>
            <li>5 GHz is <b>less crowded</b> and has <b>more channels</b> → ideal for <b>streaming</b>.</li>
          </ul></li>
        <li>Dual-band routers use the <b>same SSID</b> on both bands by default → simplest fix: <b>rename one</b>.</li>
        <li>Better range: keep the AP <b>free of obstructions</b>. Still bad? Use a <b>Wi-Fi Range Extender</b> or <b>Powerline</b>.</li>
      </ul>`],
    ["13.4", "Updating Firmware", `
      <ul>
        <li>Check routers/APs for firmware updates <b>periodically</b> — they fix common problems and <b>security vulnerabilities</b>.</li>
        <li>A WLC can upgrade firmware on <b>all its APs</b>.</li>
        <li>Cisco 3504: <b>WIRELESS → Access Points → Global Configuration → AP Image Pre-download</b>.</li>
      </ul>`]
  ],

  14: [
    ["14.1", "Two Functions of a Router", `
      <ul>
        <li><b>Routing</b> = deciding which interface to send a packet out of.</li>
        <li>The router's 2 main jobs: <b>determine the best path</b> (using its routing table) and <b>forward packets</b> toward their destination.</li>
        <li>Each network a router connects to usually needs its <b>own interface</b>.</li>
      </ul>`],
    ["14.1", "Best Path = Longest Match", `
      <ul>
        <li>Routing table entries = <b>prefix</b> (network address) + <b>prefix length</b>.</li>
        <li>The prefix length = the <b>minimum number of far-left bits</b> that must match the packet's destination IP.</li>
        <li><b>Longest match</b> = the route with the <b>most matching far-left bits</b>. Always preferred.</li>
      </ul>
      <p class="tip"><b>IPv4 example:</b> destination 172.16.0.10 matches 172.16.0.0/12, /18 and /26 → <b>/26 wins</b>.<br>
      <b>IPv6 example:</b> destination 2001:db8:c000::99 → /40 matches, <b>/48 matches (longest)</b>, 2001:db8:c000:5555::/64 does <b>not</b> match.</p>`],
    ["14.1", "Building the Routing Table", `
      <ul>
        <li><b>Directly connected</b> — added when an interface has an IP + mask and is <b>active (up and up)</b>.</li>
        <li><b>Remote networks</b> — learned by <b>static routes</b> (manual) or <b>dynamic routing protocols</b> (automatic).</li>
        <li><b>Default route</b> — used when nothing else matches. Prefix length <b>/0</b> (no bits need to match). Also called the <b>gateway of last resort</b>. Can be static or learned dynamically.</li>
      </ul>`],

    ["14.2", "Packet Forwarding Decision Process", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>Step</th></tr>
        <tr><td>1</td><td>Frame with the packet arrives on the <b>ingress</b> interface</td></tr>
        <tr><td>2</td><td>Router checks the <b>destination IP</b> and its routing table</td></tr>
        <tr><td>3</td><td>Finds the <b>longest matching prefix</b></td></tr>
        <tr><td>4</td><td>Re-encapsulates in a new frame and sends it out the <b>egress</b> interface</td></tr>
        <tr><td>5</td><td>No matching route → packet is <b>dropped</b></td></tr>
      </table></div>
      <p>After finding the best path, the router either:</p>
      <ul>
        <li><b>Forwards to a device on a directly connected network</b> — needs the destination's MAC (ARP for IPv4, ICMPv6 ND for IPv6).</li>
        <li><b>Forwards to a next-hop router</b> — looks up the <b>next-hop IP</b> in its ARP table / neighbor cache (not the destination IP).</li>
        <li><b>Drops the packet</b> — no match and <b>no default route</b>.</li>
      </ul>`],
    ["14.2", "End-to-End Forwarding & Mechanisms", `
      <ul>
        <li>Main job of forwarding: <b>encapsulate the packet</b> in the right Layer 2 frame for the outgoing interface (e.g. serial links use <b>PPP</b> or <b>HDLC</b>).</li>
      </ul>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Mechanism</th><th>How it works</th></tr>
        <tr><td>Process switching</td><td>Oldest. The <b>CPU</b> looks up the route for <b>every packet</b>, even to the same destination.</td></tr>
        <tr><td>Fast switching</td><td>Uses a <b>fast-switching cache</b>. First packet is process-switched and cached; later packets reuse the cache.</td></tr>
        <tr><td>CEF</td><td>Cisco Express Forwarding — <b>newest and default</b>. Builds a <b>FIB</b> and <b>adjacency table</b>. Entries are <b>change-triggered</b>, not packet-triggered.</td></tr>
      </table></div>`],

    ["14.3", "Basic Router Configuration Commands", `
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Command</th><th>What it does</th></tr>
        <tr><td><code>hostname R1</code></td><td>Names the router</td></tr>
        <tr><td><code>enable secret class</code></td><td>Encrypted privileged EXEC password</td></tr>
        <tr><td><code>line console 0</code> → <code>password cisco</code> → <code>login</code></td><td>Console password</td></tr>
        <tr><td><code>logging synchronous</code></td><td>Keeps log messages from cutting into your typing</td></tr>
        <tr><td><code>line vty 0 4</code> → <code>transport input ssh telnet</code></td><td>Remote access with SSH and Telnet</td></tr>
        <tr><td><code>service password-encryption</code></td><td>Encrypts plaintext passwords</td></tr>
        <tr><td><code>banner motd #…#</code></td><td>Warning message</td></tr>
        <tr><td><code>ipv6 unicast-routing</code></td><td>Turns on IPv6 routing</td></tr>
        <tr><td><code>description</code>, <code>ip address</code>, <code>ipv6 address</code></td><td>Interface settings</td></tr>
        <tr><td><code>ipv6 address fe80::1:a link-local</code></td><td>Sets the link-local address</td></tr>
        <tr><td><code>no shutdown</code></td><td>Activates the interface</td></tr>
        <tr><td><code>copy running-config startup-config</code></td><td>Saves the config</td></tr>
      </table></div>`],
    ["14.3", "Verification & Filtering", `
      <ul>
        <li>Verify: <code>show ip interface brief</code>, <code>show running-config interface …</code>, <code>show interfaces</code>, <code>show ip interface</code>, <code>show ip route</code>, <code>ping</code>. For IPv6, replace <b>ip</b> with <b>ipv6</b>.</li>
        <li>Filter output with a pipe <code>|</code>:
          <ul>
            <li><b>section</b> — whole section starting with the expression</li>
            <li><b>include</b> — only lines that match</li>
            <li><b>exclude</b> — removes lines that match</li>
            <li><b>begin</b> — everything from the first matching line onward</li>
          </ul></li>
      </ul>`],

    ["14.4", "Route Sources & Codes", `
      <p>Routes come from: <b>directly connected</b> networks, <b>static</b> routes, <b>dynamic</b> routing protocols.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Code</th><th>Meaning</th></tr>
        <tr><td>L</td><td><b>Local</b> — address assigned to a router interface</td></tr>
        <tr><td>C</td><td><b>Directly connected</b> network</td></tr>
        <tr><td>S</td><td><b>Static</b> route</td></tr>
        <tr><td>O</td><td>Learned dynamically by <b>OSPF</b></td></tr>
        <tr><td>*</td><td>Candidate for a <b>default route</b></td></tr>
      </table></div>`],
    ["14.4", "Routing Table Principles", `
      <ul>
        <li><b>1.</b> Every router decides <b>alone</b>, using only its <b>own</b> routing table.</li>
        <li><b>2.</b> One router's table <b>doesn't necessarily match</b> another's.</li>
        <li><b>3.</b> Routing info about a path <b>doesn't give return-path info</b>.</li>
      </ul>`],
    ["14.4", "Reading a Routing Table Entry", `
      <p class="tip"><code>O 10.0.4.0/24 [110/50] via 10.0.3.2, 00:24:22, Serial0/1/1</code></p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Part</th><th>Name</th><th>Meaning</th></tr>
        <tr><td>O</td><td>Route source</td><td>How it was learned (OSPF)</td></tr>
        <tr><td>10.0.4.0/24</td><td>Destination network</td><td>Prefix + prefix length</td></tr>
        <tr><td>110</td><td>Administrative distance</td><td>Trustworthiness — <b>lower is better</b></td></tr>
        <tr><td>50</td><td>Metric</td><td>Cost to reach it — <b>lower is better</b></td></tr>
        <tr><td>10.0.3.2</td><td>Next-hop</td><td>Next router's IP</td></tr>
        <tr><td>00:24:22</td><td>Route timestamp</td><td>Time since learned</td></tr>
        <tr><td>Serial0/1/1</td><td>Exit interface</td><td>Where packets go out</td></tr>
      </table></div>`],
    ["14.4", "Directly Connected, Static & Dynamic Routes", `
      <ul>
        <li><b>Directly connected</b> (C) — needs at least one active interface with IP + mask. Each also gets a <b>local route (L)</b>: <b>/32</b> for IPv4, <b>/128</b> for IPv6, so the router knows when a packet is <b>for itself</b>.</li>
        <li><b>Static routes</b> — manual, explicit path; <b>not updated automatically</b>. 3 main uses:
          <ul>
            <li>Easy maintenance in <b>small networks</b> that won't grow much</li>
            <li>A single <b>default route</b> for anything without a more specific match</li>
            <li>Routing to/from <b>stub networks</b> (one route in, router has only <b>one neighbor</b>)</li>
          </ul></li>
        <li>Example on R1: <code>ip route 10.0.4.0 255.255.255.0 10.0.3.2</code> and <code>ipv6 route 2001:db8:acad:4::/64 2001:db8:acad:3::2</code> (remote network + next-hop).</li>
        <li><b>Dynamic routing protocols</b> — routers automatically share reachability and status of remote networks (network discovery, maintaining tables).</li>
        <li>OSPF routes show code <b>O</b> and <b>via</b> the next-hop. <b>IPv6</b> routing protocols use the next-hop's <b>link-local</b> address.</li>
      </ul>`],
    ["14.4", "Default Route & Table Structure", `
      <ul>
        <li>Default route: IPv4 <b>0.0.0.0/0</b>, IPv6 <b>::/0</b> — zero bits need to match.</li>
        <li><b>IPv4</b> table keeps the old <b>classful</b> layout:
          <ul>
            <li><b>Child route</b> — indented; a subnet of a classful network. Has the source and forwarding info.</li>
            <li><b>Parent route</b> — the classful network above it, less indented, <b>no source code</b>.</li>
            <li>Directly connected networks are <b>always child routes</b> (local address is a /32).</li>
          </ul></li>
        <li><b>IPv6</b> was never classful → every entry is formatted the <b>same way</b>.</li>
      </ul>`],
    ["14.4", "Administrative Distance (AD)", `
      <p>If the router learns the same network from several sources, it installs the one with the <b>lowest AD</b> (most trustworthy). Each network appears <b>only once</b> in the table.</p>
      <div class="tbl-wrap"><table class="tbl">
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

    ["14.5", "Static or Dynamic?", `
      <p>They're <b>not mutually exclusive</b> — most networks use <b>both</b>.</p>
      <ul>
        <li><b>Static</b> is used: as a <b>default route to the ISP</b>, for routes <b>outside the routing domain</b>, to <b>explicitly define a path</b>, for <b>stub networks</b>. Good for small networks with one way out; adds <b>security/control</b>.</li>
        <li><b>Dynamic</b> is used: in networks with <b>more than a few routers</b>, when the topology changes and a <b>new path</b> must be found automatically, for <b>scalability</b>.</li>
      </ul>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Feature</th><th>Dynamic</th><th>Static</th></tr>
        <tr><td>Config complexity</td><td>Independent of network size</td><td>Increases with network size</td></tr>
        <tr><td>Topology changes</td><td>Adapts automatically</td><td>Admin must intervene</td></tr>
        <tr><td>Scalability</td><td>Simple to complex</td><td>Simple only</td></tr>
        <tr><td>Security</td><td>Must be configured</td><td>Inherent</td></tr>
        <tr><td>Resource usage</td><td>CPU, memory, link bandwidth</td><td>None extra</td></tr>
        <tr><td>Path predictability</td><td>Depends on topology & protocol</td><td>Set by the admin</td></tr>
      </table></div>`],
    ["14.5", "Dynamic Routing Protocols", `
      <ul>
        <li>Used since the late <b>1980s</b>. <b>RIPv1</b> released <b>1988</b>; its algorithms were used on <b>ARPANET</b> as early as <b>1969</b>.</li>
        <li><b>IGP</b> — inside one organization's routing domain. <b>EGP</b> — between organizations (autonomous systems). The <b>only EGP is BGP</b>, used by <b>ISPs</b>.</li>
      </ul>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th></th><th>Distance vector</th><th>Link-state</th><th>Path vector (EGP)</th></tr>
        <tr><td>IPv4</td><td>RIPv2, EIGRP</td><td>OSPFv2, IS-IS</td><td>BGP-4</td></tr>
        <tr><td>IPv6</td><td>RIPng, EIGRP for IPv6</td><td>OSPFv3, IS-IS for IPv6</td><td>BGP-MP</td></tr>
      </table></div>`],
    ["14.5", "Protocol Purpose & Components", `
      <ul>
        <li><b>Purpose:</b> discover remote networks · keep routing info up to date · choose the best path · find a new best path if the current one fails.</li>
        <li><b>Components:</b>
          <ul>
            <li><b>Data structures</b> — tables/databases kept in <b>RAM</b></li>
            <li><b>Routing protocol messages</b> — discover neighbors and exchange info</li>
            <li><b>Algorithm</b> — a finite list of steps to pick the best path</li>
          </ul></li>
        <li>The best route is offered to the routing table and installed if no other source has a <b>lower AD</b>.</li>
      </ul>`],
    ["14.5", "Best Path, Metrics & Load Balancing", `
      <p>Best path = the path with the <b>lowest metric</b>.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Protocol</th><th>Metric</th></tr>
        <tr><td>RIP</td><td><b>Hop count</b>; each router = 1 hop; <b>max 15 hops</b></td></tr>
        <tr><td>OSPF</td><td><b>Cost</b> based on cumulative <b>bandwidth</b>; faster link = lower cost</td></tr>
        <tr><td>EIGRP</td><td><b>Slowest bandwidth + delay</b>; can include load and reliability</td></tr>
      </table></div>
      <ul style="margin-top:12px">
        <li><b>Equal cost load balancing</b> — two or more paths with the same metric → traffic is sent over <b>all of them equally</b>. The table shows one destination with <b>multiple exit interfaces</b>.</li>
        <li>Automatic with dynamic protocols; with static routes, configure multiple routes with <b>different next hops</b>.</li>
        <li><b>Only EIGRP</b> supports <b>unequal cost</b> load balancing.</li>
      </ul>`]
  ]
};



/* ---------------------------------------------------------
   REACTION PICS
   --------------------------------------------------------- */
const REACT = {"good": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"], "bad": ["data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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", "data:image/jpeg;base64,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"]};
const pickReact = k => REACT[k][Math.floor(Math.random() * REACT[k].length)];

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
  const score = k => `<div class="row-score">${best[k] != null ? `<b>${best[k]}%</b>` : ""}</div>`;

  const mastered = new Set(store.get("mastered", []));
  const prog = m => {
    const qs = BANK.filter(q => m === "all" || q.m === m);
    const done = qs.filter(q => mastered.has(q.id)).length;
    return { done, total: qs.length, pct: Math.round((done / qs.length) * 100) };
  };
  const all = prog("all");
  const level = all.pct >= 90 ? "Exam ready" : all.pct >= 70 ? "Proficient" : all.pct >= 40 ? "Developing" : all.pct > 0 ? "Beginner" : "Not started";

  const rows = [12, 13, 14].map(m => { const p = prog(m); return `
    <article class="row">
      <div class="row-num">${m}</div>
      <div class="row-main">
        <h3>${esc(MODULES[m].title)}</h3>
        <div class="mbar" title="${p.done} of ${p.total} questions mastered"><span style="width:${p.pct}%"></span></div>
        <p class="row-sub">${p.done}/${p.total} mastered · ${p.pct}%</p>
      </div>
      ${score(m)}
      <div class="row-actions">
        <button class="link" data-action="notes" data-mod="${m}">Notes</button>
        <button class="link" data-action="flash" data-mod="${m}">Flashcards</button>
        <button class="btn btn-primary" data-action="setup" data-mod="${m}">Start</button>
      </div>
    </article>`; }).join("");

  app.innerHTML = `
  <section class="view home">
    <h1>Modules 12–14</h1>
    <div class="stats">
      <div class="stat-card mastery">
        <div class="stat-top"><span class="stat-label">Overall mastery</span><span class="level">${level}</span></div>
        <div class="stat-num">${all.pct}<small>%</small></div>
        <div class="mbar big"><span style="width:${all.pct}%"></span></div>
        <p class="stat-sub">${all.done} of ${all.total} questions answered correctly at least once</p>
      </div>
      <div class="stat-card sticker-card">
        <span class="stat-label"><span class="sticker-mini">${STICKER_SVG}</span>Stickers won</span>
        <div class="stat-num">${store.get("stickers", 0)}</div>
        <p class="stat-sub"><b>Win a sticker</b> for every correct answer!</p>
      </div>
      <div class="stat-card">
        <span class="stat-label"><span class="pdot live-dot"></span>Reviewing now</span>
        <div class="stat-num" id="presence-big">–</div>
        <p class="stat-sub">People online</p>
      </div>
    </div>
    <div class="list">${rows}</div>
    <div class="list">
      <article class="row row-exam">
        <div class="row-num">All</div>
        <div class="row-main"><h3>Mock Exam</h3><p class="row-sub">Timed · all modules</p></div>
        ${score("all")}
        <div class="row-actions"><button class="btn btn-primary" data-action="setup" data-mod="all">Start</button></div>
      </article>
    </div>
    <h2 class="section-title">Wall of Fame</h2>
    <div class="wall">
      ${[...REACT.good, ...REACT.bad].map((src, k) => `<figure class="pic" style="--r:${[-4, 3, -2, 5, -3, 2, -5, 4][k % 8]}deg"><img src="${src}" alt=""></figure>`).join("")}
    </div>
  </section>`;
  scrollTop();
  if (typeof renderPresence === "function") renderPresence();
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

      <p class="field-label">Mode</p>
      <div class="choice-list">
        <button class="choice" data-set="mode" data-val="practice" aria-pressed="${setup.mode === "practice"}">
          <span class="radio"></span>
          <span><b>Practice</b><small>Answer shown after each question</small></span>
        </button>
        <button class="choice" data-set="mode" data-val="exam" aria-pressed="${setup.mode === "exam"}">
          <span class="radio"></span>
          <span><b>Exam</b><small>Timed · results at the end</small></span>
        </button>
      </div>

      <p class="field-label">Questions</p>
      <div class="seg">
        ${counts.map(c => `<button data-set="count" data-val="${c}" aria-pressed="${String(setup.count) === String(c)}">${c === "All" ? `All (${pool.length})` : c}</button>`).join("")}
      </div>

      <div class="modal-foot">
        <button class="btn" data-action="close-modal">Cancel</button>
        <button class="btn btn-primary" data-action="begin">Start (${n})</button>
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
    last: -1,
    react: []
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
  if (el) { el.textContent = fmtTime(left); el.classList.toggle("low", left <= 60); }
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
      if (isAns) { cls += " is-correct"; tail = `<span class="opt-tag">Correct</span>`; }
      else if (picked) { cls += " is-wrong"; tail = `<span class="opt-tag">Yours</span>`; }
      else cls += " is-dim";
    } else if (sel.includes(oi)) cls += " is-selected";
    return `<button class="${cls}${multi ? " multi" : ""}" data-action="pick" data-i="${oi}" ${showResult ? "disabled" : ""}>
      <span class="opt-key">${LETTERS[oi]}</span><span class="opt-text">${esc(o)}</span>${tail}
    </button>`;
  }).join("");

  if (showResult && !S.react[i]) S.react[i] = pickReact(isRight ? "good" : "bad");
  const feedback = showResult ? `
    <div class="feedback ${isRight ? "good" : "bad"}">
      <img class="react" src="${S.react[i]}" alt="">
      <div>${isRight ? `<p class="won">${STICKER_SVG} +1 sticker</p>` : ""}<p>${esc(q.e)}</p></div>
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
        : `<button class="btn btn-primary" data-action="next">Next</button>`;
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

  const instruction = (!showResult && multi) ? `<p class="instruction">Select ${q.a.length}</p>` : "";

  app.innerHTML = `
  <section class="quiz">
    <div class="quiz-bar">
      <button class="link" data-action="quit">← Exit</button>
      <span class="quiz-title">${esc(S.label)}</span>
      ${S.limit ? `<span class="timer" id="timer">${fmtTime(S.limit - elapsed())}</span>` : `<span class="counter">${i + 1} / ${total}</span>`}
    </div>
    <div class="progress" role="progressbar" aria-valuenow="${done}" aria-valuemax="${total}"><span style="width:${(done / total) * 100}%"></span></div>

    <div class="qcard ${enter ? "enter" : ""}">
      <p class="qmeta">${esc(q.t)}</p>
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
  </section>`;
}

const STICKER_SVG = `<svg class="sticker-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 15.4 6.8 18.1l1-5.8L3.5 8.2l5.9-.9z" fill="currentColor"/></svg>`;

function addStickers(n) { store.set("stickers", store.get("stickers", 0) + n); }

function markMastered(ids) {
  const set = new Set(store.get("mastered", []));
  ids.forEach(id => set.add(id));
  store.set("mastered", [...set]);
}
function lockAnswer(i) {
  S.locked[i] = true;
  if (sameSet(S.ans[i], S.qs[i].a)) { addStickers(1); S.earned = (S.earned || 0) + 1; S.justWon = i; markMastered([S.qs[i].id]); }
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
  if (S.mode === "practice" && !multi) lockAnswer(i);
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
  if (S.mode === "exam" && S.score) { addStickers(S.score); S.earned = S.score; markMastered(S.qs.filter((q, k) => sameSet(S.ans[k], q.a)).map(q => q.id)); }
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
      <span class="t-name">${esc(t.t)}</span>
      <span class="t-bar"><span class="${p < 50 ? "low" : p < 75 ? "mid" : ""}" style="width:${p}%"></span></span>
      <span class="t-val">${t.c}/${t.n}</span>
    </li>`;
  }).join("");

  const items = S.qs.map((q, i) => ({ q, i, ok: sameSet(S.ans[i], q.a) }))
    .filter(r => filter === "all" || !r.ok);
  const review = items.map(({ q, i, ok }) => `
    <li class="rv ${ok ? "ok" : "no"}">
            <p class="rv-q">${esc(q.q)}</p>
      ${!ok ? `<p class="rv-line"><span>Yours</span>${S.ans[i].length ? S.ans[i].map(a => esc(q.o[a])).join(", ") : "No answer"}</p>` : ""}
      <p class="rv-line good"><span>Answer</span>${q.a.map(a => esc(q.o[a])).join(", ")}</p>
      <p class="rv-why">${esc(q.e)}</p>
    </li>`).join("");

  app.innerHTML = `
  <section class="view results">
    <header class="score-head">
      <img class="react-big" src="${S.resultPic ||= pickReact(S.pct >= 75 ? "good" : "bad")}" alt="">
      <div class="score"><b>${S.pct}%</b><span>${S.score} / ${total} · ${fmtTime(S.time)}</span></div>
      ${S.earned ? `<p class="won big">${STICKER_SVG} You won ${S.earned} sticker${S.earned > 1 ? "s" : ""}!</p>` : ""}
      <div class="btn-row">
        ${wrong ? `<button class="btn btn-primary" data-action="retry-wrong">Retry ${wrong} missed</button>` : ""}
        <button class="btn" data-action="retry-all">Try again</button>
        <button class="btn" data-action="home">Home</button>
      </div>
    </header>

    <h2 class="section-title">By topic</h2>
    <ul class="topics">${topicRows}</ul>

    <div class="section-title split">
      <h2>Review</h2>
      <div class="seg seg-sm">
        <button data-action="filter" data-f="wrong" aria-pressed="${filter === "wrong"}">Wrong (${wrong})</button>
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
      <span class="quiz-title">${esc(MODULES[mod].title)}</span>
      <span class="counter">${F.i + 1} of ${total}</span>
    </div>
    <div class="progress"><span style="width:${((F.i + 1) / total) * 100}%"></span></div>

    <button class="card ${F.flipped ? "flipped" : ""}" data-action="flip" aria-label="Flip card">
      <span class="face front">
        <span class="face-label">${esc(q.t)}</span>
        <span class="face-text">${esc(q.q)}</span>
        <span class="face-hint">Click to flip</span>
      </span>
      <span class="face back">
        <span class="face-label">Answer</span>
        <span class="face-text">${q.a.map(a => esc(q.o[a])).join("<br>")}</span>
        <span class="face-hint">${esc(q.e)}</span>
      </span>
    </button>

    <div class="btn-row center">
      <button class="btn" data-action="fprev" ${F.i === 0 ? "disabled" : ""}>Previous</button>
      <button class="btn btn-primary" data-action="fnext" ${F.i === total - 1 ? "disabled" : ""}>Next</button>
    </div>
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
    <h1 class="notes-title">${esc(MODULES[mod].title)}</h1>
    <div class="tabs" role="tablist">
      ${[12, 13, 14].map(m => `<button role="tab" data-action="notes" data-mod="${m}" aria-selected="${m === mod}">Module ${m}</button>`).join("")}
    </div>
    ${secs}
    <div class="note-end">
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
    case "check": lockAnswer(S.idx); viewQuiz(); break;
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

/* ---------------------------------------------------------
   THEME
   --------------------------------------------------------- */
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  document.querySelectorAll("[data-theme-pick]").forEach(b => b.setAttribute("aria-pressed", b.dataset.themePick === t));
  store.set("theme", t);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-theme-pick]");
  if (b) applyTheme(b.dataset.themePick);
});
const THEMES = ["matrix", "sand", "rose", "mono"];
const savedTheme = store.get("theme", "matrix");
applyTheme(THEMES.includes(savedTheme) ? savedTheme : "matrix");


/* ---------------------------------------------------------
   LIVE CHAT · PRESENCE · NOTIFICATIONS
   Realtime via a public MQTT-over-WebSocket broker, so it
   works on static hosting (Vercel) with no server.
   --------------------------------------------------------- */
const CHAT_TOPIC = "networkslastdance/nw2-review/chat/v2";
const CHAT_BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
const REACTIONS = ["👍", "😂", "❤️", "😮", "😢", "🔥"];

// persistent identity for this browser (used for avatars + reactions)
const ME = (() => { let id = store.get("chatId", ""); if (!id) { id = Math.random().toString(36).slice(2, 12); store.set("chatId", id); } return id; })();
const CONN = Math.random().toString(36).slice(2, 8); // per-tab connection id

const CHAT = {
  open: false, msgs: [], status: "idle", unread: 0, client: null,
  editing: false, pickFor: null, draftAvatar: undefined, lightbox: null
};
const seen = new Set();
const peers = new Map();   // conn -> last seen
const people = store.get("chatPeople", {}); // cid -> { name, av }

const chatName = () => store.get("chatName", "");
const chatAvatar = () => store.get("chatAvatar", "");

/* ---------- helpers ---------- */
function initials(n) { return (n || "?").trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase(); }
function hue(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function avatarHTML(cid, name, size = 30) {
  const p = cid === ME ? { av: chatAvatar() } : (people[cid] || {});
  if (p.av) return `<img class="av" src="${p.av}" alt="" style="width:${size}px;height:${size}px">`;
  return `<span class="av av-fallback" style="width:${size}px;height:${size}px;--h:${hue(cid || name)}">${esc(initials(name))}</span>`;
}
function safeImg(s) { return typeof s === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : ""; }
function fmtClock(t) { return new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }

function compressImage(file, max, quality) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject; img.src = r.result;
    };
    r.onerror = reject; r.readAsDataURL(file);
  });
}
function squareAvatar(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(img.width, img.height), c = document.createElement("canvas");
        c.width = c.height = 72;
        c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 72, 72);
        resolve(c.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = reject; img.src = r.result;
    };
    r.onerror = reject; r.readAsDataURL(file);
  });
}

/* ---------- message store ---------- */
function chatSave() {
  store.set("chatPeople", people);
  try { localStorage.setItem("srwe:chatMsgs", JSON.stringify(CHAT.msgs.slice(-80))); }
  catch (_) { try { localStorage.setItem("srwe:chatMsgs", JSON.stringify(CHAT.msgs.slice(-80).map(m => ({ ...m, img: "" })))); } catch (__) {} }
}
function normMsg(m) {
  if (!m || typeof m.id !== "string" || typeof m.name !== "string") return null;
  const r = {};
  if (m.r && typeof m.r === "object") for (const e of REACTIONS) if (Array.isArray(m.r[e])) r[e] = m.r[e].filter(x => typeof x === "string").slice(0, 200);
  return { id: m.id.slice(0, 40), cid: String(m.cid || "").slice(0, 20), name: m.name.slice(0, 24), text: String(m.text || "").slice(0, 300), img: safeImg(m.img), at: Number(m.at) || Date.now(), r };
}
function chatAdd(raw, quiet) {
  const m = normMsg(raw);
  if (!m || (!m.text && !m.img)) return false;
  if (seen.has(m.id)) {
    // merge reactions from history sync
    const ex = CHAT.msgs.find(x => x.id === m.id);
    if (ex) for (const e in m.r) ex.r[e] = [...new Set([...(ex.r[e] || []), ...m.r[e]])];
    return false;
  }
  seen.add(m.id);
  CHAT.msgs.push(m);
  CHAT.msgs.sort((a, b) => a.at - b.at);
  if (CHAT.msgs.length > 100) CHAT.msgs.splice(0, CHAT.msgs.length - 100);
  if (!quiet && m.cid !== ME) notify(m);
  return true;
}

/* ---------- networking ---------- */
function pub(obj) { if (CHAT.client && CHAT.client.connected) CHAT.client.publish(CHAT_TOPIC, JSON.stringify({ ...obj, conn: CONN, cid: ME })); }
function hello() { if (chatName()) pub({ t: "hi", name: chatName(), av: chatAvatar() }); else pub({ t: "hi" }); }
function onlineCount() {
  const now = Date.now();
  for (const [k, t] of peers) if (now - t > 45000) peers.delete(k);
  return CHAT.status === "live" ? peers.size + 1 : 0;
}

function chatConnect(i = 0) {
  if (CHAT.client) return;
  if (typeof mqtt === "undefined") { CHAT.status = "offline"; renderChat(); renderPresence(); return; }
  if (i === 0) (store.get("chatMsgs", []) || []).forEach(m => chatAdd(m, true));
  CHAT.status = "connecting";
  const client = mqtt.connect(CHAT_BROKERS[i], { clientId: "nw2_" + ME + "_" + CONN, clean: true, reconnectPeriod: 3000, connectTimeout: 8000, keepalive: 30 });
  CHAT.client = client;
  let ok = false;

  client.on("connect", () => {
    ok = true; CHAT.status = "live";
    client.subscribe(CHAT_TOPIC, () => { hello(); pub({ t: "sync-req" }); });
    renderChat(true); renderPresence();
  });
  client.on("message", (_t, payload) => {
    let d; try { d = JSON.parse(payload.toString()); } catch (_) { return; }
    if (!d || d.conn === CONN) return;
    if (d.conn) peers.set(d.conn, Date.now());
    if (d.cid && typeof d.name === "string") {
      people[d.cid] = { name: d.name.slice(0, 24), av: safeImg(d.av) || (people[d.cid] || {}).av || "" };
    }
    switch (d.t) {
      case "msg": if (chatAdd(d.m)) { chatSave(); renderChat(true); } break;
      case "react": applyReact(d.mid, d.e, d.cid, d.on); chatSave(); renderChat(); break;
      case "sync-req": setTimeout(() => pub({ t: "sync", to: d.conn, msgs: CHAT.msgs.slice(-40), people }), 200 + Math.random() * 900); break;
      case "sync":
        if (d.to === CONN) {
          if (d.people && typeof d.people === "object") for (const k in d.people) {
            const p = d.people[k]; if (p && typeof p.name === "string" && !people[k]) people[k] = { name: p.name.slice(0, 24), av: safeImg(p.av) };
          }
          let added = false; (d.msgs || []).forEach(m => { if (chatAdd(m, true)) added = true; });
          chatSave(); if (added) renderChat(true);
        }
        break;
      case "bye": peers.delete(d.conn); break;
    }
    renderPresence(); if (CHAT.open) renderChatHead();
  });
  client.on("reconnect", () => { CHAT.status = "connecting"; renderChat(); renderPresence(); });
  client.on("offline", () => { CHAT.status = "connecting"; renderChat(); renderPresence(); });
  client.on("error", () => {});
  setTimeout(() => { if (!ok && i + 1 < CHAT_BROKERS.length) { client.end(true); CHAT.client = null; chatConnect(i + 1); } }, 9000);
}
setInterval(() => { hello(); renderPresence(); if (CHAT.open) renderChatHead(); }, 15000);
window.addEventListener("beforeunload", () => pub({ t: "bye" }));

function sendMsg(text, img) {
  const m = { id: ME + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), cid: ME, name: chatName(), text: text || "", img: img || "", at: Date.now(), r: {} };
  chatAdd(m, true); chatSave(); renderChat(true);
  pub({ t: "msg", name: chatName(), av: chatAvatar(), m });
}
function applyReact(mid, e, who, on) {
  const m = CHAT.msgs.find(x => x.id === mid);
  if (!m || !REACTIONS.includes(e) || typeof who !== "string") return;
  const list = new Set(m.r[e] || []);
  on ? list.add(who) : list.delete(who);
  m.r[e] = [...list];
  if (!m.r[e].length) delete m.r[e];
}
function toggleReact(mid, e) {
  const m = CHAT.msgs.find(x => x.id === mid); if (!m) return;
  const on = !(m.r[e] || []).includes(ME);
  applyReact(mid, e, ME, on); chatSave(); CHAT.pickFor = null; renderChat();
  pub({ t: "react", name: chatName(), av: chatAvatar(), mid, e, on });
}

/* ---------- notifications (work during quizzes/exams too) ---------- */
function notify(m) {
  const preview = m.img && !m.text ? "Sent a photo" : m.text;
  if (!CHAT.open || document.hidden) CHAT.unread++;
  if (document.hidden && "Notification" in window && Notification.permission === "granted") {
    try { const n = new Notification(m.name, { body: preview, tag: "nw2-chat", icon: (people[m.cid] || {}).av || undefined }); n.onclick = () => { window.focus(); openChat(); n.close(); }; } catch (_) {}
  }
  if (!CHAT.open) showToast(m, preview);
  if (!document.hidden && !CHAT.open) ping();
}
let audioCtx = null;
function ping() {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sine"; o.frequency.value = 880; g.gain.value = 0.0001;
    o.connect(g); g.connect(audioCtx.destination); o.start();
    g.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
    o.stop(audioCtx.currentTime + 0.3);
  } catch (_) {}
}
function showToast(m, preview) {
  const root = $("#notify-root");
  const el = document.createElement("button");
  el.className = "toast-msg";
  el.dataset.chat = "open";
  el.innerHTML = `${avatarHTML(m.cid, m.name, 36)}<span class="toast-body"><b>${esc(m.name)}</b><span>${esc(preview).slice(0, 120)}</span></span>`;
  root.prepend(el);
  while (root.children.length > 3) root.lastChild.remove();
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 300); }, 5000);
}
function openChat() { CHAT.open = true; CHAT.unread = 0; $("#notify-root").innerHTML = ""; renderChat(true); }

/* ---------- live presence (topbar) ---------- */
function renderPresence() {
  const el = $("#presence");
  if (!el) return;
  const n = onlineCount();
  el.className = "presence " + (CHAT.status === "live" ? "on" : "");
  el.innerHTML = CHAT.status === "live"
    ? `<span class="pdot"></span><b>${n}</b>&nbsp;online`
    : CHAT.status === "offline" ? `<span class="pdot"></span>Offline` : `<span class="pdot"></span>Connecting…`;
  const big = $("#presence-big");
  if (big) big.textContent = CHAT.status === "live" ? n : "–";
}

/* ---------- chat UI ---------- */
function renderChatHead() {
  const h = $("#chat-status"); if (!h) return;
  h.innerHTML = CHAT.status === "live" ? `<span class="dot live"></span>${onlineCount()} online`
    : CHAT.status === "offline" ? `<span class="dot"></span>Offline` : `<span class="dot"></span>Connecting…`;
}

function profileForm() {
  const av = CHAT.draftAvatar !== undefined ? CHAT.draftAvatar : chatAvatar();
  const name = chatName();
  return `<form class="chat-profile" data-chat-form="profile">
    <b>${name ? "Edit profile" : "Join the chat"}</b>
    <label class="av-pick" title="Add a profile photo (optional)">
      ${av ? `<img src="${av}" alt="">` : `<span class="av-empty"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span>`}
      <input type="file" accept="image/*" id="av-file" hidden>
    </label>
    <span class="av-hint">Profile photo (optional)${av ? ` · <button type="button" class="link" data-chat="clear-av">Remove</button>` : ""}</span>
    <input id="chat-name-input" maxlength="24" autocomplete="off" placeholder="Your name" value="${esc(name)}" required>
    <button class="btn btn-primary" type="submit">${name ? "Save" : "Join chat"}</button>
    ${name ? `<button type="button" class="btn" data-chat="cancel-edit">Cancel</button>` : ""}
  </form>`;
}

function messageHTML(m, prev) {
  const mine = m.cid === ME;
  const grouped = prev && prev.cid === m.cid && m.at - prev.at < 120000;
  const reacts = Object.entries(m.r || {}).filter(([, v]) => v.length).map(([e, v]) =>
    `<button class="rchip ${v.includes(ME) ? "me" : ""}" data-chat="react" data-mid="${esc(m.id)}" data-e="${e}">${e} ${v.length}</button>`).join("");
  const picker = CHAT.pickFor === m.id ? `<div class="rpicker">${REACTIONS.map(e => `<button data-chat="react" data-mid="${esc(m.id)}" data-e="${e}">${e}</button>`).join("")}</div>` : "";
  return `<li class="msg ${mine ? "mine" : ""} ${grouped ? "grouped" : ""}">
    ${!mine ? `<span class="msg-av">${grouped ? "" : avatarHTML(m.cid, m.name)}</span>` : ""}
    <div class="msg-col">
      ${!mine && !grouped ? `<span class="msg-name">${esc(m.name)}</span>` : ""}
      <div class="bubble-row">
        <div class="bubble ${m.img && !m.text ? "only-img" : ""}">
          ${m.img ? `<img class="msg-img" src="${m.img}" alt="Photo from ${esc(m.name)}" data-chat="zoom" data-mid="${esc(m.id)}">` : ""}
          ${m.text ? `<span>${esc(m.text)}</span>` : ""}
        </div>
        <button class="react-btn" data-chat="pick" data-mid="${esc(m.id)}" aria-label="React">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>
        </button>
      </div>
      ${picker}
      ${reacts ? `<div class="rchips">${reacts}</div>` : ""}
      <span class="msg-time">${fmtClock(m.at)}</span>
    </div>
  </li>`;
}

function renderChat(scroll) {
  const root = $("#chat-root");
  if (!root) return;
  const name = chatName();
  const badge = CHAT.unread ? `<span class="chat-unread">${CHAT.unread > 9 ? "9+" : CHAT.unread}</span>` : "";
  const fab = `<button class="chat-fab" data-chat="toggle" aria-label="${CHAT.open ? "Close chat" : "Open chat"}">
    ${CHAT.open
      ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>`}
    ${badge}</button>`;

  const lightbox = CHAT.lightbox ? `<div class="lightbox" data-chat="close-zoom"><img src="${CHAT.lightbox}" alt=""></div>` : "";
  if (!CHAT.open) { root.innerHTML = fab + lightbox; return; }

  let body;
  if (CHAT.status === "offline") {
    body = `<div class="chat-empty"><b>Chat couldn't load</b><p>Check your internet connection, then refresh the page.</p></div>`;
  } else if (!name || CHAT.editing) {
    body = profileForm();
  } else {
    const list = CHAT.msgs.map((m, k) => messageHTML(m, CHAT.msgs[k - 1])).join("") || `<li class="chat-hint">No messages yet. Say hi!</li>`;
    const live = CHAT.status === "live";
    body = `<ul class="chat-list" id="chat-list">${list}</ul>
      <form class="chat-input" data-chat-form="send">
        <label class="attach" title="Send a photo" aria-label="Send a photo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>
          <input type="file" accept="image/*" id="img-file" hidden ${live ? "" : "disabled"}>
        </label>
        <input id="chat-text" maxlength="300" autocomplete="off" placeholder="Message" ${live ? "" : "disabled"}>
        <button class="btn btn-primary" type="submit" aria-label="Send" ${live ? "" : "disabled"}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>
      </form>`;
  }

  const prevList = $("#chat-list");
  const nearBottom = !prevList || prevList.scrollHeight - prevList.scrollTop - prevList.clientHeight < 80;
  const prevTop = prevList ? prevList.scrollTop : 0;
  const keep = document.activeElement && document.activeElement.id === "chat-text" ? $("#chat-text").value : null;
  const keepName = document.activeElement && document.activeElement.id === "chat-name-input" ? $("#chat-name-input").value : null;

  root.innerHTML = `
    <section class="chat-panel" aria-label="Live chat">
      <header class="chat-head">
        <div><b>Live chat</b><span class="chat-status" id="chat-status"></span></div>
        ${name && !CHAT.editing ? `<button class="me-chip" data-chat="edit" title="Edit profile">${avatarHTML(ME, name, 26)}<span>${esc(name)}</span></button>` : ""}
        ${"Notification" in window && Notification.permission === "default" && name ? `<button class="link bell" data-chat="perm" title="Get notified when the tab is in the background">Enable alerts</button>` : ""}
      </header>
      ${body}
    </section>
    ${fab}${lightbox}`;
  renderChatHead();

  if (keep !== null && $("#chat-text")) { const t = $("#chat-text"); t.value = keep; t.focus(); }
  if (keepName !== null && $("#chat-name-input")) { const t = $("#chat-name-input"); t.value = keepName; t.focus(); }
  const list = $("#chat-list");
  if (list) {
    const toBottom = (scroll && nearBottom) || !prevList;
    list.scrollTop = toBottom ? list.scrollHeight : prevTop;
    if (toBottom) list.querySelectorAll("img").forEach(im => { if (!im.complete) im.addEventListener("load", () => { list.scrollTop = list.scrollHeight; }, { once: true }); });
  }
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-chat]");
  if (!b) { if (CHAT.pickFor && !e.target.closest(".rpicker")) { CHAT.pickFor = null; renderChat(); } return; }
  const a = b.dataset.chat;
  if (a === "toggle") { CHAT.open ? (CHAT.open = false, renderChat()) : openChat(); if (CHAT.open && $("#chat-text")) $("#chat-text").focus(); }
  else if (a === "open") { openChat(); }
  else if (a === "edit") { CHAT.editing = true; CHAT.draftAvatar = undefined; renderChat(); }
  else if (a === "cancel-edit") { CHAT.editing = false; CHAT.draftAvatar = undefined; renderChat(true); }
  else if (a === "clear-av") { e.preventDefault(); CHAT.draftAvatar = ""; renderChat(); }
  else if (a === "pick") { CHAT.pickFor = CHAT.pickFor === b.dataset.mid ? null : b.dataset.mid; renderChat(); }
  else if (a === "react") { toggleReact(b.dataset.mid, b.dataset.e); }
  else if (a === "zoom") { const m = CHAT.msgs.find(x => x.id === b.dataset.mid); if (m) { CHAT.lightbox = m.img; renderChat(); } }
  else if (a === "close-zoom") { CHAT.lightbox = null; renderChat(); }
  else if (a === "perm") { Notification.requestPermission().then(() => renderChat()); }
});

document.addEventListener("change", async e => {
  if (e.target.id === "av-file" && e.target.files[0]) {
    try { CHAT.draftAvatar = await squareAvatar(e.target.files[0]); } catch (_) {}
    const keepName = $("#chat-name-input") ? $("#chat-name-input").value : "";
    renderChat(); if ($("#chat-name-input")) $("#chat-name-input").value = keepName;
  }
  if (e.target.id === "img-file" && e.target.files[0]) {
    const f = e.target.files[0];
    try {
      let data = await compressImage(f, 720, 0.65);
      if (data.length > 180000) data = await compressImage(f, 520, 0.55);
      sendMsg($("#chat-text") ? $("#chat-text").value.trim() : "", data);
      if ($("#chat-text")) $("#chat-text").value = "";
    } catch (_) {}
  }
});

document.addEventListener("submit", e => {
  const f = e.target.closest("[data-chat-form]");
  if (!f) return;
  e.preventDefault();
  if (f.dataset.chatForm === "profile") {
    const v = $("#chat-name-input").value.trim().slice(0, 24);
    if (!v) return;
    store.set("chatName", v);
    if (CHAT.draftAvatar !== undefined) store.set("chatAvatar", CHAT.draftAvatar);
    CHAT.editing = false; CHAT.draftAvatar = undefined;
    hello(); renderChat(true);
    if ($("#chat-text")) $("#chat-text").focus();
  } else {
    const input = $("#chat-text");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    sendMsg(text, "");
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && CHAT.lightbox) { CHAT.lightbox = null; renderChat(); e.stopImmediatePropagation(); return; }
  if (e.target.closest && e.target.closest(".chat-panel")) e.stopImmediatePropagation();
}, true);

document.addEventListener("visibilitychange", () => { if (!document.hidden && CHAT.open) { CHAT.unread = 0; renderChat(); } });

chatConnect();
renderChat();
renderPresence();

viewHome();