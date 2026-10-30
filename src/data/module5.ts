import type { Assessment, Lesson } from '@/types/learning'

// Module 5 — Network Basics.
// Drafted against the shared full-course plan (.work/full-course-plan.md).
// All command examples are safe and read-only (ipconfig, ping) or clearly
// reversible (restarting your own router; ipconfig /flushdns only clears a
// cache). No security-weakening or destructive steps are instructed.

export const lessons: Lesson[] = [
  {
    id: 'm5-l1',
    number: 1,
    title: 'Devices, Routers, and Local Networks',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator describe whether an AI tool failure is on the laptop, on the local network, or somewhere out on the internet.',
    goal: 'By the end of this lesson you can explain what a local network is, name the job of the router and the modem, and sketch the path from a laptop to an internet service.',
    why: 'When an AI evaluation portal will not load, the cause can sit in your laptop, in your home network, or beyond it. Evaluators who know the basic map — device, router, modem, internet provider — can narrow the search before touching any settings, and can write a first sentence like "the laptop reaches the router but not the internet" that saves the support team an hour.',
    explanation: [
      'A network is two or more devices connected so they can exchange data. A local area network (LAN) is the small network in one home or office: your laptop, phone, and printer. The internet is the worldwide network of networks that your LAN joins through a paid connection from an internet service provider (ISP) — the company that sells you internet access.',
      'Data travels in packets: small, addressed chunks, like individual letters instead of one long scroll. This idea — packet switching — is the foundation everything else in this module stands on.',
      'Two boxes do the heavy lifting at home. The modem connects your home to your ISP\'s line (the cable, fiber, or phone line coming into the building). The router creates and manages your local network: it gives each device a local identity (Lesson 2), shares the one internet connection between all your devices, and directs packets between your LAN and the internet. Many homes have one combined box that does both jobs; the roles are still separate. Your laptop usually talks to the router over Wi-Fi (radio) or an Ethernet cable (Lesson 3).',
      'The path for a web page request is: your laptop sends packets to the router; the router passes them through the modem to the ISP; the ISP carries them across the internet to the server that hosts the page; replies travel the same path back. "Local" means the part up to your router; "internet" means everything beyond it. This local-versus-internet line is the single most useful split in network diagnosis (Lessons 4 and 5).',
      'A brief networking history. Researchers developed packet switching in the 1960s, and in 1969 the ARPANET connected its first computers at UCLA and Stanford Research Institute, growing to four sites by the end of that year. In 1973–1974, Vint Cerf and Bob Kahn designed TCP/IP, the protocol pair that lets different kinds of networks interconnect; the ARPANET switched to TCP/IP in 1983, the moment often treated as the internet\'s birthday. The ARPANET itself was retired in 1990, but TCP/IP still carries your evaluation traffic today.',
    ],
    analogy:
      'Think of a hotel. Your room is your laptop. The hotel\'s front desk is the router: it knows every guest (device), hands out room numbers (local addresses, Lesson 2), and forwards your requests. The loading dock is the modem: the one place where the hotel connects to the city\'s roads. The ISP is the road network, and the restaurant across town that delivers your meal is the server. If dinner never arrives, the failure could be in your room, at the front desk, at the loading dock, on the roads, or at the restaurant — and each possibility has a different fix.',
    workedExample: {
      title: 'Step by step — mapping a simulated home network',
      steps: [
        'Situation (simulated for practice): A teammate\'s home setup: one combined modem-router box from the ISP, a Windows laptop on Wi-Fi, a Samsung phone on Wi-Fi, and a printer on an Ethernet cable.',
        'Name the LAN: laptop, phone, and printer together form the local network; the combined box is their router (and also their modem).',
        'Trace the local path: laptop to router over radio; printer to router over cable. Both are "local" — they do not need the internet to reach each other.',
        'Trace the internet path: a request to an AI portal goes laptop to router to modem to ISP to the portal\'s server, and back.',
        'Conclusion you can act on later: if the printer works but the portal does not, the LAN half of the path is alive, and suspicion moves beyond the router. Lesson 4 turns this into commands.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided observation, about 3 minutes — nothing to configure',
      steps: [
        'Find your router (or combined modem-router box) at home. Note its indicator lights and whether your laptop connects by cable or Wi-Fi.',
        'List, on paper, every device on your local network: laptop, phone, TV, printer, and so on.',
        'On your laptop, open Settings > Network & internet and note whether it shows Wi-Fi or Ethernet — that is how your laptop reaches the router. (Interface wording varies with Windows versions; verify on your device.)',
        'Say the path out loud: my device, to the router, through the modem, to the ISP, to the internet.',
        'There is nothing to submit and nothing to change. The map is the skill.',
      ],
    },
    mistakes: [
      'Saying "the Wi-Fi is down" when only internet access failed. Wi-Fi is the local radio link to the router; the internet is everything beyond it. Lesson 3 and Lesson 4 make this precise.',
      'Thinking the modem and the router are the same device. They can be one box, but the jobs differ: modem connects to the ISP, router runs the local network.',
      'Assuming a web page failing means the whole network failed. The server on the far end can be down while your LAN is perfectly healthy.',
      'Believing local connections need the internet. Devices on the same LAN can reach each other even during an internet outage.',
      'Restarting equipment before forming the map. Diagnose first (Lesson 4); a restart erases the evidence you needed.',
    ],
    quickCheck: [
      {
        id: 'm5-l1-q1',
        prompt: 'What is a local area network (LAN)?',
        options: [
          'The worldwide network of networks.',
          'The cable coming into the building from the provider.',
          'The small network of devices in one home or office, such as your laptop, phone, and printer.',
          'The company that sells internet access.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. That is the internet. Review this lesson\'s Plain explanation, first paragraph.',
          'Wrong. That is the ISP\'s line, which the modem connects to. Review this lesson\'s Plain explanation, third paragraph.',
          'Correct. A LAN is the local group of devices connected to each other through your router.',
          'Wrong. That is the internet service provider (ISP). Review this lesson\'s Plain explanation, first paragraph.',
        ],
        reviewLessonId: 'm5-l1',
      },
      {
        id: 'm5-l1-q2',
        prompt: 'Which statement correctly separates the router\'s job from the modem\'s job?',
        options: [
          'The router connects the home to the ISP line; the modem manages the local network.',
          'The modem connects the home to the ISP; the router creates and manages the local network and directs traffic between it and the internet.',
          'They are always two separate physical boxes.',
          'The router stores web pages; the modem plays video.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. The jobs are swapped. Review this lesson\'s Plain explanation, third paragraph.',
          'Correct. One physical box often does both, but the two roles are distinct.',
          'Wrong. Many homes use one combined box; the roles are still separate. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. Neither stores or plays content; they move packets. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm5-l1',
      },
      {
        id: 'm5-l1-q3',
        prompt: 'Why are the 1969 ARPANET and the 1983 TCP/IP switchover considered milestones?',
        options: [
          '1969: the first connected research computers of the network that grew into the internet; 1983: ARPANET adopted TCP/IP, the protocol pair still used today.',
          '1969: Wi-Fi was invented; 1983: the first laptop shipped.',
          '1969: the first website launched; 1983: the web became graphical.',
          '1969: Microsoft released MS-DOS; 1983: Microsoft released Windows.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. The Internet Society\'s history documents the first ARPANET nodes in 1969 and the Cerf/Kahn TCP/IP design that ARPANET adopted in 1983.',
          'Wrong. Wi-Fi and laptops arrived much later. Review this lesson\'s history paragraph.',
          'Wrong. The World Wide Web began around 1989–1991, decades after the 1969 network milestone. Review this lesson\'s history paragraph.',
          'Wrong. Those are operating-system events (1981 and later), not networking milestones. Review this lesson\'s history paragraph.',
        ],
        reviewLessonId: 'm5-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Network',
        definition: 'Two or more devices connected so they can exchange data.',
      },
      {
        term: 'LAN (local area network)',
        definition: 'The small network within one home or office — your laptop, phone, printer — joined to the internet through a router.',
      },
      {
        term: 'Router',
        definition: 'The device that creates and manages the local network and directs packets between your devices and the internet.',
      },
      {
        term: 'Modem',
        definition: 'The device that connects your home network to your ISP\'s line; often combined with the router in one box.',
      },
      {
        term: 'ISP (internet service provider)',
        definition: 'The company that sells you internet access.',
      },
      {
        term: 'Packet',
        definition: 'A small, addressed chunk of data; networks move data as many packets rather than one continuous stream.',
      },
      {
        term: 'Local vs internet',
        definition: 'The split between "up to your router" (local) and "everything beyond it" (internet); the key line in diagnosis.',
      },
    ],
    recallCards: [
      {
        id: 'M5L1-RC1',
        front: 'What is a LAN?',
        back: 'The local area network: the devices in one home or office connected through the router.',
      },
      {
        id: 'M5L1-RC2',
        front: 'What is the difference between a modem and a router?',
        back: 'Modem connects the home to the ISP line; router creates and manages the local network and directs traffic to and from the internet. Often one combined box.',
      },
      {
        id: 'M5L1-RC3',
        front: 'What is a packet?',
        back: 'A small, addressed chunk of data; networks send many packets instead of one continuous stream.',
      },
      {
        id: 'M5L1-RC4',
        front: 'Trace the path of a web page request from your laptop.',
        back: 'Laptop to router (Wi-Fi or cable), through the modem to the ISP, across the internet to the server, and back the same way.',
      },
      {
        id: 'M5L1-RC5',
        front: 'Give the two key milestones of early networking history.',
        back: '1969: first ARPANET computers connected; 1983: ARPANET switched to TCP/IP, the protocols still in use (ARPANET retired 1990).',
      },
    ],
    sources: [
      {
        title:
          'Internet Society, "A Brief History of the Internet" (Leiner, Cerf, Clark, Kahn, Kleinrock, et al.) — supports packet-switching origins, the 1969 first ARPANET nodes (UCLA, SRI, UCSB, Utah), the 1973–1974 Cerf/Kahn TCP/IP design, and the 1990 decommissioning of ARPANET',
        url: 'https://www.internetsociety.org/internet/history-internet/brief-history-internet/',
      },
      {
        title:
          'Microsoft Learn, "Fundamentals of computer networking" — supports network types, devices, and TCP/IP as communication fundamentals',
        url: 'https://learn.microsoft.com/en-us/training/modules/network-fundamentals/',
      },
      {
        title:
          'Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the modem/router restart roles and the distinction between local connection and internet access',
        url: 'https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: router and modem designs change, and combined boxes are increasingly common; the role split (modem = to the ISP, router = local network) is the stable fact.',
      'Freshness note: the exact Settings > Network & internet wording varies between Windows versions; verify on your device.',
    ],
    verifyItems: [
      'Confirm the Internet Society history page still documents the 1969 first nodes and the Cerf/Kahn TCP/IP work. (Historical fact, low risk.)',
      'Confirm the 1983 TCP/IP switchover claim against the page\'s Timeline section. (Stated on the page; verify wording on next review.)',
    ],
  },
  {
    id: 'm5-l2',
    number: 2,
    title: 'IP Addresses, DHCP, and DNS',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator read a laptop\'s network settings and tell whether addressing or name lookup is the failing piece.',
    goal: 'By the end of this lesson you can explain what an IP address, a default gateway, DHCP, and DNS are, and read your own settings with ipconfig.',
    why: 'Nearly every network ticket mentions at least one of these three services. If an evaluator can say "the laptop has no valid IP address" or "the name does not resolve but the address works," the right specialist can fix it in minutes. These are the readings you will collect in Lesson 4.',
    explanation: [
      'An IP address is a device\'s numeric identity on a network — where packets are delivered. The common IPv4 form is four numbers separated by dots, like 192.168.1.57. Addresses beginning 192.168 (along with a few other reserved ranges) are private addresses used inside local networks; your router hands these out at home. Along with the address, a device needs two more settings: the subnet mask, which marks which addresses count as "local," and the default gateway, which is the router\'s own local address — the door packets use to leave the LAN.',
      'Almost nobody types these settings by hand. DHCP (Dynamic Host Configuration Protocol) is the automatic system that does it: when your laptop joins a network, the router (acting as the DHCP server) lends it an IP address, the subnet mask, the default gateway, and the DNS server addresses. The loan is called a lease, because it expires and is renewed automatically. This is why a laptop "just works" on a new Wi-Fi network.',
      'DNS (Domain Name System) solves a human problem: people remember names like learn.microsoft.com, but networks deliver to numbers. DNS is the lookup service that translates a name into an IP address before any packets flow. Your computer also keeps a DNS cache — a short-term memory of recent lookups — so repeated visits are faster. If DNS fails, the symptom is specific: names fail while numeric addresses still work. Lesson 4 uses exactly that contrast.',
      'Read your own settings any time with the read-only command ipconfig (from Module 4: open PowerShell or Command Prompt and type it). It prints, per adapter, the IPv4 address, subnet mask, and default gateway; ipconfig /all adds the DNS servers. If the IPv4 address begins 169.254, Windows is telling you it asked for a DHCP lease and got no answer — it invented a fallback address instead, which cannot reach the internet. Microsoft\'s own troubleshooting guide calls this out as a DHCP failure signal.',
    ],
    analogy:
      'An office building makes the three pieces concrete. Your IP address is your desk number — where mail gets delivered. DHCP is the facilities desk that assigns you a desk when you arrive, hands you the building map (subnet mask), tells you where the mail room is (default gateway), and points you to the directory (DNS server) — and your desk assignment is a lease you renew, not a purchase. DNS is that lobby directory: it turns "Accounts Department" (a name) into "4th floor, desk 412" (a number). If the directory clerk is away, you cannot find anyone by name, even though all the desks still have working numbers.',
    workedExample: {
      title: 'Step by step — reading a simulated ipconfig report',
      steps: [
        'Situation (simulated for practice): ipconfig prints — IPv4 Address: 192.168.1.57; Subnet Mask: 255.255.255.0; Default Gateway: 192.168.1.1; and ipconfig /all adds — DNS Servers: 192.168.1.1.',
        'Identify the device: 192.168.1.57 is this laptop\'s private address on the LAN.',
        'Identify the door out: the default gateway 192.168.1.1 is the router — packets for the internet go there first.',
        'Identify the lookup service: DNS queries also go to the router (192.168.1.1), which forwards them onward.',
        'Sanity check: none of the addresses starts with 169.254, so DHCP succeeded. The addressing layer is healthy; if a site still fails, look at Lesson 4\'s steps before blaming the laptop.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes — read-only',
      steps: [
        'Open PowerShell (Module 4: Windows key, type PowerShell, Enter).',
        'Type ipconfig and press Enter. Find your wireless adapter and write down three values: IPv4 Address, Subnet Mask, Default Gateway.',
        'Check the first numbers of your IPv4 address: 192.168 means a normal private address; 169.254 would mean DHCP failed.',
        'Type ipconfig /all and find the DNS Servers line — often the same address as your gateway, because the router forwards lookups.',
        'Nothing was changed: ipconfig only displays settings. There is nothing to submit.',
      ],
    },
    mistakes: [
      'Treating an IP address as permanent. DHCP addresses are leased and can change; describe what ipconfig shows now, not what it showed last week.',
      'Thinking a 192.168 address identifies you on the internet. It is private to your LAN; the internet sees the connection your ISP provides.',
      'Confusing DNS failure with total network failure. If numbers work but names do not, the network is alive and the lookup service is the suspect.',
      'Typing settings manually to "fix" things. DHCP exists so you do not have to; read first, change later, and only with guidance.',
      'Ignoring the 169.254 signal. It is Windows explicitly reporting "no DHCP answer"; it is not a random address.',
    ],
    quickCheck: [
      {
        id: 'm5-l2-q1',
        prompt: 'What does DHCP do on a home network?',
        options: [
          'Translates website names into IP addresses.',
          'Automatically lends each device an IP address plus the subnet mask, default gateway, and DNS server settings.',
          'Encrypts the Wi-Fi signal.',
          'Physically connects the home to the ISP.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. That is DNS. Review this lesson\'s Plain explanation, third paragraph.',
          'Correct. Microsoft describes DHCP as automatic assignment of IP configuration, handed out as a lease.',
          'Wrong. Encryption is a Wi-Fi security feature, not DHCP. Review this lesson\'s Plain explanation, second paragraph.',
          'Wrong. That is the modem\'s role, not DHCP\'s. Review this lesson\'s Plain explanation, second paragraph.',
        ],
        reviewLessonId: 'm5-l2',
      },
      {
        id: 'm5-l2-q2',
        prompt: 'A site\'s numeric IP address works, but its name does not. Which service is the suspect?',
        options: [
          'DHCP, because the lease expired.',
          'The modem, because it lost the ISP line.',
          'DNS, because the name-to-number lookup is failing while the network path itself works.',
          'The Ethernet cable, because it is unplugged.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. If DHCP had failed, the numeric address would not work either. Review this lesson\'s Plain explanation, second paragraph.',
          'Wrong. A dead ISP line would break numbers and names alike. Review this lesson\'s Plain explanation, third paragraph.',
          'Correct. Names failing while addresses work is the classic DNS signature, and Lesson 4 turns it into a two-command test.',
          'Wrong. A disconnected cable would stop all traffic, not just names. Review this lesson\'s Plain explanation, third paragraph.',
        ],
        reviewLessonId: 'm5-l2',
      },
      {
        id: 'm5-l2-q3',
        prompt: 'ipconfig shows an IPv4 address of 169.254.0.42. What is Windows telling you?',
        options: [
          'The laptop received a normal private address from the router.',
          'The laptop asked for a DHCP lease, got no answer, and invented a fallback address that cannot reach the internet.',
          'The DNS server is offline.',
          'The address belongs to the ISP\'s server.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Normal router-assigned home addresses look like 192.168.x.x. Review this lesson\'s Plain explanation, first and fourth paragraphs.',
          'Correct. Microsoft\'s Wi-Fi troubleshooting guide names the 169.254.x.x pattern as "Windows couldn\'t get an IP address from your router."',
          'Wrong. A DNS failure leaves the IP address normal and breaks only names. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. Your LAN address is never the ISP\'s server; the gateway is the router. Review this lesson\'s Plain explanation, first paragraph.',
        ],
        reviewLessonId: 'm5-l2',
      },
    ],
    keyTerms: [
      {
        term: 'IP address',
        definition: 'A device\'s numeric identity on a network, such as 192.168.1.57 in IPv4 form.',
      },
      {
        term: 'Private address',
        definition: 'An address usable only inside a local network; home networks typically use 192.168.x.x.',
      },
      {
        term: 'Subnet mask',
        definition: 'The setting that marks which addresses count as local to this network.',
      },
      {
        term: 'Default gateway',
        definition: 'The router\'s local address — the door packets use to leave the LAN for the internet.',
      },
      {
        term: 'DHCP (Dynamic Host Configuration Protocol)',
        definition: 'The automatic system that lends devices their IP address, subnet mask, gateway, and DNS settings.',
      },
      {
        term: 'Lease',
        definition: 'The time-limited loan of a DHCP address, renewed automatically.',
      },
      {
        term: 'DNS (Domain Name System)',
        definition: 'The lookup service that translates names like learn.microsoft.com into IP addresses; results are cached briefly for speed.',
      },
    ],
    recallCards: [
      {
        id: 'M5L2-RC1',
        front: 'What four settings does DHCP hand a device automatically?',
        back: 'IP address, subnet mask, default gateway, and DNS server addresses — as a renewable lease.',
      },
      {
        id: 'M5L2-RC2',
        front: 'What is the default gateway?',
        back: 'The router\'s local address — the door packets use to leave the LAN.',
      },
      {
        id: 'M5L2-RC3',
        front: 'What does DNS do, and what is the symptom when it fails?',
        back: 'Translates names into IP addresses; failure means names stop working while numeric addresses still work.',
      },
      {
        id: 'M5L2-RC4',
        front: 'Which read-only command shows your IP address, gateway, and (with /all) DNS servers?',
        back: 'ipconfig (ipconfig /all for the full report).',
      },
      {
        id: 'M5L2-RC5',
        front: 'What does an IPv4 address starting with 169.254 mean?',
        back: 'DHCP failed: Windows got no answer from the router and invented a fallback address that cannot reach the internet.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, "What is DHCP Server in Windows Server?" — supports DHCP as automatic assignment of IP address, subnet mask, default gateway, and DNS options, and the lease model (RFC 2131/2132)',
        url: 'https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top',
      },
      {
        title:
          'Microsoft Learn, "Domain Name System (DNS) in Windows and Windows Server" — supports DNS as the standard protocol mapping names to IP addresses, with caching',
        url: 'https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-top',
      },
      {
        title:
          'Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the 169.254.x.x DHCP-failure signal and checking DNS server settings',
        url: 'https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c',
      },
      {
        title:
          'Microsoft Learn, ipconfig command reference — supports ipconfig displaying IPv4 address, subnet mask, and default gateway, and /all for the full configuration',
        url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: IPv4, DHCP, and DNS are decades-stable protocols. Exact ipconfig output layout varies slightly between Windows versions; read the labels, not the spacing.',
    ],
    verifyItems: [
      'Confirm the Microsoft Support page still describes 169.254.x.x as a DHCP failure signal. (Support pages are edited over time; recheck yearly.)',
      'Confirm the ipconfig reference still lists /all as showing the full TCP/IP configuration. (Stable reference page, low risk.)',
    ],
  },
  {
    id: 'm5-l3',
    number: 3,
    title: 'Wi-Fi, Ethernet, Signal, and Internet Access',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator judge whether a weak or failing connection to an AI portal is a local Wi-Fi problem before escalating anything.',
    goal: 'By the end of this lesson you can explain how Wi-Fi and Ethernet differ, what affects Wi-Fi signal, what the 2.4 GHz and 5 GHz bands trade off, and what "connected to Wi-Fi but no internet" means.',
    why: 'Most home and office laptops reach the router over Wi-Fi, and Wi-Fi quality depends on physics: distance, walls, and interference. An evaluator who understands this can recognize "the connection is local and weak" versus "the network path is fine" — and can gather the evidence Lesson 4 needs without changing a single setting.',
    explanation: [
      'Ethernet is the wired connection: a cable from the device to the router. It is stable and fast because the signal stays inside the cable. Wi-Fi is radio: your laptop and the router (acting as the wireless access point) exchange packets over the air. Radio is convenient but shares the air with walls, furniture, your body, and neighboring electronics — all of which weaken or disturb the signal.',
      'A Wi-Fi network has a public name, the SSID — the name you click when connecting. Many routers broadcast on more than one frequency band. Per Microsoft\'s own guidance: the 2.4 GHz band reaches farther and passes through walls better but is slower and more crowded (microwaves, cordless phones, and Bluetooth share it); the 5 GHz band is faster and less congested but shorter-range and weaker through walls; newer routers may add a 6 GHz band that is fastest nearby but needs recent hardware on both ends. A router using one name for several bands lets Windows pick automatically; separate names let you choose.',
      'Signal strength rules from Microsoft\'s home-layout guidance: fewer walls and obstacles between device and router is better; closer is better (though not right on top of the router); placing the router centrally and higher helps; metal objects near the path can interfere. If you cannot move, a network extender is the usual fix direction — a router setting or hardware topic beyond this course.',
      'The sentence "connected to Wi-Fi, but no internet" is not a contradiction — it is the local-versus-internet split from Lesson 1 showing itself. Your laptop can have a perfectly strong radio link to the router (local) while the router has no working path onward through the modem and ISP (internet). Windows detects this by sending a small test request to a server on the internet; when no answer returns, it shows "No internet" under the network name. Reading that label correctly — local good, internet bad — tells you where to look first.',
    ],
    analogy:
      'Ethernet is a private intercom wire between your office and the front desk: always clear, always the same. Wi-Fi is talking across the office: fine at one desk, muffled behind a filing cabinet, and drowned out when the microwave in the break room runs. The 2.4 GHz band is a deep voice that carries through walls; the 5 GHz band is a fast-talking voice that is crisp nearby but lost behind one wall. And "connected to Wi-Fi, no internet" is hearing the front desk perfectly while the front desk tells you the phone lines to the outside world are down.',
    workedExample: {
      title: 'Step by step — reading a simulated connectivity complaint',
      steps: [
        'Situation (simulated for practice): "The evaluation portal video call keeps freezing when I work from the kitchen. In the office room it is fine." The router sits in the office room.',
        'Classify: the failure follows location, not time of day — a signal-quality pattern, not an outage pattern.',
        'Check the band clue (simulated): the laptop shows it is connected to the 5 GHz band, which Microsoft notes has shorter range and weaker wall penetration. The kitchen is two walls away.',
        'Form the honest explanation: the local radio link is weak at the kitchen; the internet beyond the router is not implicated at all.',
        'Fix directions (choose with the household, no settings changed here): move closer to the router, connect to the 2.4 GHz band for range, or plug in an Ethernet cable for the call. Record which one was tried and the result.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided observation, about 3 minutes — read-only',
      steps: [
        'Click the Wi-Fi icon in the taskbar and note your network\'s name (its SSID). Do not change anything.',
        'Open Settings > Network & internet > Wi-Fi, then your network\'s properties, and look for the band or channel information if shown. (Exact wording varies with Windows versions; verify on your device.)',
        'Watch the Wi-Fi signal indicator while standing near the router, then while two rooms away. Fewer bars at distance is the physics from this lesson, visible.',
        'If your router shows two similarly named networks (one perhaps ending in 5G or 5GHz), you now know why: two bands, two trade-offs.',
        'On your Samsung phone: the same band names appear in its Wi-Fi list; no settings to change.',
        'Nothing to submit. Recognizing SSID, band, and signal strength is the skill.',
      ],
    },
    mistakes: [
      'Blaming the internet provider for a weak local signal. Freezing that follows your location in the home points at Wi-Fi physics, not the ISP.',
      'Assuming 5 GHz is always better. It is faster nearby but shorter-ranged; two walls away, 2.4 GHz often wins.',
      'Reading "connected" as "has internet." The label describes the local link; Windows\' "No internet" label describes the onward path.',
      'Moving the router into a cabinet or corner "to hide it." Placement against a wall, low down, or inside metal furniture weakens everyone\'s signal.',
      'Changing router settings as a first response. Observe and record first; band and channel changes are decisions to make with evidence and the household\'s agreement.',
    ],
    quickCheck: [
      {
        id: 'm5-l3-q1',
        prompt: 'What does the Wi-Fi label "Connected — No internet" mean?',
        options: [
          'The Wi-Fi radio is broken.',
          'The local link to the router works, but the onward path through the modem and ISP does not.',
          'The laptop has no IP address.',
          'The router is broadcasting on the wrong band.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A broken radio would show no connection at all. Review this lesson\'s Plain explanation, fourth paragraph.',
          'Correct. Windows shows this when its small test request to an internet server gets no answer, while the local Wi-Fi link is fine.',
          'Wrong. A missing IP address is a different failure — the 169.254 signal. Review this lesson\'s Plain explanation, fourth paragraph.',
          'Wrong. Band choice affects speed and range, not whether the ISP path exists. Review this lesson\'s Plain explanation, second paragraph.',
        ],
        reviewLessonId: 'm5-l3',
      },
      {
        id: 'm5-l3-q2',
        prompt: 'Two walls separate you from the router and your video call stutters. Based on Microsoft\'s guidance, which change is most promising?',
        options: [
          'Switch to the 5 GHz band, because higher numbers travel farther.',
          'Switch to the 2.4 GHz band or move closer, because 2.4 GHz passes through obstacles better and distance weakens signal.',
          'Stand right next to the router, because touching distance is the strongest position.',
          'Rename the SSID to a shorter word.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. 5 GHz is faster but shorter-ranged and weaker through walls. Review this lesson\'s Plain explanation, second paragraph.',
          'Correct. Band choice and distance/walls are exactly the levers Microsoft\'s home-layout guidance lists.',
          'Wrong. Microsoft notes the strongest signal is usually a few feet from the router, not right next to it. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. The SSID is only a label; renaming it changes nothing about radio physics. Review this lesson\'s Plain explanation, second paragraph.',
        ],
        reviewLessonId: 'm5-l3',
      },
      {
        id: 'm5-l3-q3',
        prompt: 'How does Ethernet differ from Wi-Fi as a way to reach the router?',
        options: [
          'Ethernet is a cable connection — stable because the signal stays in the wire; Wi-Fi is radio — convenient but affected by distance, walls, and interference.',
          'Ethernet is radio; Wi-Fi is a cable.',
          'Ethernet only works when the internet is down.',
          'Wi-Fi is always faster than Ethernet.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Cable equals predictable; radio equals flexible but physical.',
          'Wrong. Exactly reversed. Review this lesson\'s Plain explanation, first paragraph.',
          'Wrong. Both are local links to the router; neither depends on the internet being up. Review this lesson\'s Plain explanation, first paragraph.',
          'Wrong. Wi-Fi speed varies with band, distance, and interference; a cable is typically the steadier performer. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm5-l3',
      },
    ],
    keyTerms: [
      {
        term: 'Wi-Fi',
        definition: 'Radio-based networking between a device and the router acting as wireless access point.',
      },
      {
        term: 'Ethernet',
        definition: 'The wired cable connection between a device and the router; stable because the signal stays in the wire.',
      },
      {
        term: 'SSID',
        definition: 'The public name of a Wi-Fi network — the name you click when connecting.',
      },
      {
        term: 'Band (2.4 GHz / 5 GHz / 6 GHz)',
        definition: 'The radio frequency group a Wi-Fi network uses; lower bands reach farther through walls, higher bands are faster at short range.',
      },
      {
        term: 'Signal strength',
        definition: 'How strong the radio link is; drops with distance, walls, and interference.',
      },
      {
        term: 'Interference',
        definition: 'Disturbance of the radio signal by obstacles or other electronics such as microwaves and Bluetooth devices.',
      },
      {
        term: 'No internet (limited connectivity)',
        definition: 'Windows label meaning the local Wi-Fi link works but the test request to an internet server got no answer.',
      },
    ],
    recallCards: [
      {
        id: 'M5L3-RC1',
        front: 'What is the trade-off between the 2.4 GHz and 5 GHz Wi-Fi bands?',
        back: '2.4 GHz: longer range, better through walls, slower and more crowded. 5 GHz: faster and less congested, but shorter range and weaker through walls.',
      },
      {
        id: 'M5L3-RC2',
        front: 'What does "Connected — No internet" tell you?',
        back: 'The local link to the router works; the onward path through the modem and ISP does not. Look beyond the router.',
      },
      {
        id: 'M5L3-RC3',
        front: 'Name three things that weaken Wi-Fi signal.',
        back: 'Distance from the router, walls and obstacles (especially metal), and interference from other electronics such as microwaves and Bluetooth devices.',
      },
      {
        id: 'M5L3-RC4',
        front: 'What is an SSID?',
        back: 'The public name of a Wi-Fi network — the name you click when connecting.',
      },
      {
        id: 'M5L3-RC5',
        front: 'Why is Ethernet often the quick answer for an important call?',
        back: 'A cable link is unaffected by walls, distance, and radio interference, so it removes the local Wi-Fi variable entirely.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Wi-Fi and your home layout" — supports the 2.4 GHz / 5 GHz / 6 GHz band trade-offs, signal-strength and placement guidance, SSIDs, and interference sources',
        url: 'https://support.microsoft.com/en-us/windows/experience/connectivity-networking/wi-fi-and-your-home-layout',
      },
      {
        title:
          'Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the "Connected to Wi-Fi but no internet" (limited connectivity) explanation and how Windows detects it with a small test request',
        url: 'https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c',
      },
      {
        title:
          'Microsoft Support, "How to improve your internet connection for better call quality in Microsoft Teams" — cross-checks the 2.4 GHz vs 5 GHz pros and cons (range and obstacles vs throughput and congestion)',
        url: 'https://support.microsoft.com/en-us/teams/troubleshooting/how-to-improve-your-internet-connection-for-better-call-quality-in-microsoft-teams',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Wi-Fi standards evolve (Wi-Fi 6E added the 6 GHz band; newer standards will follow). The physics trade-off — range and walls versus speed — is the stable fact.',
      'Freshness note: the exact Settings path to band/channel details varies between Windows versions; verify on your device.',
    ],
    verifyItems: [
      'Confirm the Microsoft home-layout page still lists the 2.4 GHz / 5 GHz / 6 GHz pros and cons table. (Support page; content is periodically refreshed.)',
      'Confirm the Fix Wi-Fi page still explains the "No internet" (limited connectivity) detection via a small HTTP request. (Support page; recheck yearly.)',
    ],
  },
  {
    id: 'm5-l4',
    number: 4,
    title: 'Diagnose a Connection with Safe Evidence',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This gives an evaluator a safe, read-only routine for proving where a connection to an AI service breaks — laptop, router, or beyond.',
    goal: 'By the end of this lesson you can run the four-step evidence routine — check the basics, read ipconfig, ping the gateway, compare name vs number — and say which network segment failed, without changing any settings.',
    why: 'Support teams trust reports that contain evidence. "ping the router works, pinging the site\'s name fails" is actionable in a way "the internet is broken" never is. Every command in this lesson only reads or tests; it changes nothing, which makes it safe to run during a live incident.',
    explanation: [
      'The routine follows the network map from Lesson 1, from nearest to farthest. Step one — check the basics with your eyes: is Wi-Fi turned on, is Airplane mode off, are you connected to the right SSID (Lesson 3)? Microsoft\'s own troubleshooting guide starts exactly here.',
      'Step two — read the addressing with ipconfig (read-only; Lesson 2). Three findings matter: a normal 192.168.x.x address means DHCP worked; a 169.254.x.x address means it did not; and the Default gateway line tells you the router\'s address for step three.',
      'Step three — ping the gateway. ping is the classic reachability test: it sends small echo request messages to an address and reports whether replies come back and how long they took, in milliseconds (ms). From PowerShell or Command Prompt, type ping followed by the gateway address from step two — for example ping 192.168.1.1. Replies mean your laptop and router are talking: the local link, whether Wi-Fi or Ethernet, is alive. Request timed out or no replies mean the problem is local — between you and the router.',
      'Step four — compare name versus number. ping a website\'s name (for example, a well-known site) and, separately, ping your gateway by number again. Microsoft\'s ping documentation states the rule: if pinging the IP address succeeds but pinging the name fails, you have a name-resolution (DNS) problem — the network is alive but the directory lookup fails (Lesson 2). If both fail beyond the gateway while the gateway itself answers, the problem lies with the modem, the ISP, or the far end — beyond your home.',
      'Two famous next steps are deliberately not part of this read-only routine. Restarting the modem and router (Microsoft\'s guidance: unplug, wait about 30 seconds, reconnect modem first, then router) is safe and reversible, but it briefly disconnects everyone and erases the live evidence — so gather your readings first and get the household\'s agreement. And ipconfig /flushdns, which clears the DNS cache, is harmless but changes state; treat it as a fix step after diagnosis, with permission, not as part of evidence gathering. Report shape for your notes: symptom, the four readings, which segment failed, fix direction.',
    ],
    analogy:
      'Diagnosing a connection is like tracing why a letter never arrived. Step one: did you actually drop it in a mailbox (Wi-Fi on, right network)? Step two: does your own address label make sense (ipconfig)? Step three: can the local post office reach the sorting hub — send them a "please confirm you exist" postcard and watch for the reply (ping the gateway)? Step four: does the street name exist in the postal directory even when the street number route works (name vs number, DNS)? Each test costs nothing, harms nothing, and each answer moves suspicion one segment farther down the route.',
    workedExample: {
      title: 'Simulated diagnostic walkthrough',
      steps: [
        'Situation (simulated for practice): "The AI evaluation portal will not load on my laptop." All command outputs below are invented for practice.',
        'Basics: Wi-Fi icon shows connected to the home SSID; Airplane mode is off.',
        'ipconfig shows IPv4 192.168.1.57, gateway 192.168.1.1 — addressing is healthy (no 169.254).',
        'ping 192.168.1.1 shows four replies, time around 4 ms — the local link to the router works.',
        'ping the portal\'s name prints "could not find host." ping a public DNS resolver by its well-known numeric address replies fine — names fail while numbers work: a DNS-signature finding (Lesson 2).',
        'Conclusion for the ticket: "Local network and router reachable (ping gateway OK, 0% loss). Name resolution failing (could not find host) while numeric reachability works. Segment at fault: DNS lookup, not Wi-Fi, not the ISP line. Fix direction: clear the DNS cache (ipconfig /flushdns) with the owner\'s permission, verify DNS server settings, retest."',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — read-only tests',
      steps: [
        'Open PowerShell or Command Prompt (Module 4).',
        'Type ipconfig and press Enter. Note your IPv4 address and Default gateway (Lesson 2).',
        'Type ping followed by a space and your default gateway address, then press Enter. Four replies with times in ms mean your local link works. This only sends tiny test packets — it changes nothing.',
        'Type ping www.microsoft.com and press Enter. Watch the first line: it shows the name being translated to an address by DNS (Lesson 2) before the replies. If you are offline right now, note which step failed instead — that is the routine working.',
        'Write one sentence of evidence: "Gateway ping: ok/fail; name ping: ok/fail." This sentence is the heart of every good network ticket.',
        'Do not restart any equipment for this exercise — observation only.',
      ],
    },
    mistakes: [
      'Restarting the router first. It is a real fix, but it erases the live evidence; take the four readings before any restart.',
      'Pinging only the far-away site. If it fails, you learn nothing about where; the gateway-first order is what localizes the failure.',
      'Treating one lost packet as an outage. ping sends four by default; look at the summary (received vs lost) rather than a single line.',
      'Running ipconfig /renew or other changing commands before recording what ipconfig showed. Evidence first, changes second.',
      'Forgetting the basics step. Airplane mode on, or the wrong SSID, wastes the whole command-line routine.',
    ],
    quickCheck: [
      {
        id: 'm5-l4-q1',
        prompt: 'In the four-step routine, why do you ping the default gateway before pinging any website?',
        options: [
          'Because the gateway stores all websites.',
          'Because gateway replies prove the local link to the router works, separating "local problem" from "beyond the router" before you test further.',
          'Because websites block pings by law.',
          'Because pinging the gateway repairs the Wi-Fi.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. The router forwards packets; it does not host websites. Review this lesson\'s Plain explanation, third paragraph.',
          'Correct. Nearest-to-farthest order is what localizes the failure to a segment.',
          'Wrong. Some servers do not answer pings, which is exactly why the gateway is the more reliable first target — but no law is involved. Review this lesson\'s Plain explanation, third and fourth paragraphs.',
          'Wrong. ping only tests; it changes nothing. Review this lesson\'s Plain explanation, third paragraph.',
        ],
        reviewLessonId: 'm5-l4',
      },
      {
        id: 'm5-l4-q2',
        prompt: 'ping 192.168.1.1 (your gateway) replies fine, but ping followed by a website\'s name prints "could not find host." What is the finding?',
        options: [
          'The Wi-Fi signal is too weak.',
          'The ISP line is down.',
          'A DNS (name resolution) problem: the network path works but the name lookup fails.',
          'The laptop has no IP address.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Gateway replies prove the local radio or cable link works. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. The test shown did not reach beyond the router by name at all; the evidence points at lookup, not the ISP. Review this lesson\'s Plain explanation, fourth paragraph.',
          'Correct. Microsoft\'s ping documentation gives this exact rule: address works, name fails = name resolution problem.',
          'Wrong. A missing address would break the gateway ping too (and would show as 169.254.x.x). Review this lesson\'s Plain explanation, second paragraph.',
        ],
        reviewLessonId: 'm5-l4',
      },
      {
        id: 'm5-l4-q3',
        prompt: 'Which action is a fix step to take after evidence gathering (with the owner\'s agreement), rather than part of the read-only routine?',
        options: [
          'ipconfig',
          'ping the default gateway',
          'Checking that Airplane mode is off',
          'Restarting the modem and router',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. ipconfig only displays settings — pure evidence. Review this lesson\'s Plain explanation, second paragraph.',
          'Wrong. ping only sends test echoes — pure evidence. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. Reading a switch state changes nothing. Review this lesson\'s Plain explanation, first paragraph.',
          'Correct. Restarting is safe and reversible but briefly disconnects everyone and wipes live evidence — so it comes after the readings, with agreement.',
        ],
        reviewLessonId: 'm5-l4',
      },
    ],
    keyTerms: [
      {
        term: 'ping',
        definition: 'The read-only reachability test: sends echo requests to an address and reports replies and round-trip time.',
      },
      {
        term: 'ICMP echo request / reply',
        definition: 'The small messages ping exchanges to test whether a host answers.',
      },
      {
        term: 'Round-trip time (ms)',
        definition: 'How long a ping reply takes, in milliseconds; part of the evidence, not a speed rating.',
      },
      {
        term: 'Packet loss',
        definition: 'The share of ping requests with no reply; the summary line to read, not single lines.',
      },
      {
        term: '169.254.x.x (APIPA)',
        definition: 'The fallback address pattern Windows shows when DHCP gives no answer; cannot reach the internet.',
      },
      {
        term: 'DNS cache / flushdns',
        definition: 'The laptop\'s short-term memory of name lookups; ipconfig /flushdns clears it — a harmless fix step after diagnosis, with permission.',
      },
    ],
    recallCards: [
      {
        id: 'M5L4-RC1',
        front: 'Name the four steps of the safe evidence routine, in order.',
        back: 'Basics (Wi-Fi on, Airplane mode off, right SSID), ipconfig for addressing, ping the gateway, compare name vs number (DNS).',
      },
      {
        id: 'M5L4-RC2',
        front: 'What does a successful ping of the default gateway prove?',
        back: 'The local link between your device and the router works — the problem, if any, lies beyond the router.',
      },
      {
        id: 'M5L4-RC3',
        front: 'Address ping works, name ping fails. What is broken?',
        back: 'Name resolution (DNS). The network path is alive; the lookup service is failing.',
      },
      {
        id: 'M5L4-RC4',
        front: 'Why gather readings before restarting the router?',
        back: 'A restart erases live evidence and briefly disconnects everyone; evidence first, fixes after, with the household\'s agreement.',
      },
      {
        id: 'M5L4-RC5',
        front: 'Which ipconfig result signals DHCP failure, and what is the fix direction?',
        back: 'An IPv4 address starting 169.254; the laptop could not get a lease from the router — check the router and its DHCP setting with the owner.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the basics-first order (Airplane mode, network status), the ping-the-default-gateway test, the 169.254.x.x reading, and the modem/router restart procedure',
        url: 'https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c',
      },
      {
        title:
          'Microsoft Learn, ping command reference — supports ICMP echo requests/replies, four requests by default, and the rule that address-works-but-name-fails indicates a name resolution problem',
        url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping',
      },
      {
        title:
          'Microsoft Learn, ipconfig command reference — supports ipconfig as a read-only display of TCP/IP configuration and /flushdns as clearing the DNS resolver cache',
        url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: ping and ipconfig have been stable for decades. Exact output wording (for example, the "could not find host" message) varies slightly between Windows versions; the meaning is stable.',
    ],
    verifyItems: [
      'Confirm the Fix Wi-Fi page still includes the ping-the-default-gateway test and the restart order (modem first, then router). (Support page; recheck yearly.)',
      'Confirm the ping reference still states the name-resolution rule. (Stable reference page, low risk.)',
    ],
  },
  {
    id: 'm5-l5',
    number: 5,
    title: 'Case Study: The AI Evaluation Portal Will Not Load',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises the full move from a vague symptom to a localized, evidence-backed network report — the exact shape of a real escalation.',
    goal: 'By the end of this lesson you can apply the four-step routine to a realistic ticket, rule segments in or out one by one, and write a report that names the failing segment and the fix direction.',
    why: 'Most network tickets start as "the portal is down." Sometimes that is even true — but often the failing segment is the laptop\'s Wi-Fi, its addressing, its DNS, the router, or the ISP. The evaluator who localizes the segment with read-only tests turns a day of guessing into a ten-minute fix.',
    explanation: [
      'Note: All names, devices, addresses, websites, and command outputs in this lesson are a clearly labeled simulation created for practice. They are not real organizations, products, or logs.',
      'The discipline is the Lesson 4 routine plus one extra habit: compare with a second device when you can. If your phone on the same Wi-Fi loads the portal while your laptop does not, the network beyond the laptop is probably fine and suspicion narrows to the laptop. If every device fails identically, suspicion moves to the router, the modem, the ISP — or the service itself.',
      'Segment-by-segment reasoning. Laptop-local failures: Airplane mode on, wrong SSID, a 169.254.x.x address, or a failing name lookup on this laptop only. Router/modem failures: the gateway does not answer pings from any device, or a restart (with agreement) restores service. ISP failures: the gateway answers but nothing beyond it works for any device. Service failures: everything else on the internet works and only this one portal fails for everyone — then the report goes to the portal\'s operator, not your ISP.',
      'The report shape, same discipline as Module 4: symptom, evidence readings in order, the segment at fault, the fix direction, and what was deliberately not done (no settings changed, no restart yet). That last line builds trust: it tells the next person the evidence is still live.',
      'Worked numbers worth remembering as anchors: gateway ping replies in low single-digit milliseconds are normal on a healthy LAN; an IPv4 of 192.168.x.x is healthy, 169.254.x.x is not; "could not find host" names a lookup failure, "Request timed out" names a reachability failure. Anchors let you read a screen of output in seconds.',
    ],
    analogy:
      'A building manager handling "the water is off" does not call the city first. They check the apartment tap (basics), the apartment\'s own valve (addressing), the building\'s main valve (gateway ping), and whether the whole street is affected (second device). Only then do they call the water company (ISP) — with the sentence "the building\'s main valve is open and the neighboring building has water," which is the network report\'s exact equivalent.',
    workedExample: {
      title: 'Simulated case',
      steps: [
        'Ticket (simulated): "Evaluator Noor: The evaluation portal will not load on laptop Eval-7. Says the site can\'t be reached. Everything was fine yesterday. Please fix the internet."',
        'Basics: Wi-Fi on Eval-7 shows Connected to the correct SSID; Airplane mode off.',
        'Addressing (ipconfig, simulated): IPv4 192.168.1.57, gateway 192.168.1.1 — DHCP healthy; no 169.254.',
        'Local link (simulated): ping 192.168.1.1 — four replies, about 4 ms, 0% loss. The laptop-to-router segment is ruled out.',
        'Lookup test (simulated): ping the portal\'s name — "could not find host." ping a well-known public resolver by number — replies fine. The numeric path beyond the router works; names fail. Signature: DNS problem on this laptop (Lesson 2, Lesson 4).',
        'Second-device check (simulated): a colleague\'s laptop on the same Wi-Fi loads the portal. The router, ISP, and portal are all ruled out — the fault is specific to Eval-7\'s name lookup.',
        'Report: "Symptom: portal unreachable on Eval-7 only. Evidence: addressing healthy (192.168.1.57); gateway ping 0% loss; name lookup fails (could not find host) while numeric reachability works; second device on same network loads the portal. Segment at fault: DNS resolution on Eval-7. Fix direction: with the owner\'s permission, clear the DNS cache (ipconfig /flushdns), verify DNS server settings, retest. Not done: no settings changed, no restart — evidence left live."',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided analysis, about 4 minutes — no live failure needed',
      steps: [
        'Re-read the Worked example ticket, then cover the analysis. Write your own predicted failing segment before peeking.',
        'Compare: did you name DNS on the laptop, with the second-device check as the clincher? Note any step you would have ordered differently and why.',
        'Rehearse the anchor readings on your own (healthy) laptop: run ipconfig and ping your gateway, and note what "healthy" looks like so a sick reading stands out later.',
        'Draft a two-sentence report for the ticket using the shape: symptom, evidence, segment, fix direction.',
        'There is nothing to submit. The ordering and the report sentence are the deliverables.',
      ],
    },
    mistakes: [
      'Concluding "the portal is down" from one laptop\'s failure. The second-device check is what separates a laptop fault from a service outage.',
      'Skipping the gateway ping and testing only the far end. Without the middle reading, a report cannot name a segment.',
      'Reading "could not find host" as "the website is offline." It reports a lookup failure — the name was never translated, so no connection was even attempted.',
      'Restarting everything at once. Router, laptop, and DNS cache restarted together leave no way to say what fixed it; fix one thing, retest.',
      'Forgetting the "not done" line in the report. Undeclared changes make the next person\'s evidence unreliable.',
    ],
    quickCheck: [
      {
        id: 'm5-l5-q1',
        prompt: 'Eval-7 cannot load the portal; a colleague\'s laptop on the same Wi-Fi loads it fine. What does the second-device check rule out?',
        options: [
          'Only the laptop\'s screen brightness.',
          'The router, the ISP, and the portal itself — the fault is specific to Eval-7.',
          'Nothing; two devices prove nothing.',
          'The laptop entirely — it must be the ISP.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. The comparison is about the shared network path, not display hardware. Review Lesson 5 (this lesson), second paragraph.',
          'Correct. Anything beyond the laptop is shared, so a healthy second device clears every shared segment at once.',
          'Wrong. One healthy device on the same network is powerful evidence that the shared path works. Review Lesson 5 (this lesson), second paragraph.',
          'Wrong. The colleague\'s success on the same network makes the ISP an unlikely suspect. Review Lesson 5 (this lesson) and Lesson 4 — Diagnose a Connection with Safe Evidence.',
        ],
        reviewLessonId: 'm5-l5',
        reviewLessonIdsByOption: [['m5-l5'], [], ['m5-l5'], ['m5-l5', 'm5-l4']],
      },
      {
        id: 'm5-l5-q2',
        prompt: 'Simulated readings: ipconfig shows 169.254.10.15 and no default gateway line. Which segment is at fault, and what is the fix direction?',
        options: [
          'DNS on the laptop; clear the cache.',
          'The portal\'s server; email its operator.',
          'Addressing: the laptop never got a DHCP lease from the router; check the router (a restart with the household\'s agreement is the usual next step after evidence is saved).',
          'Wi-Fi signal strength; buy a longer cable.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. DNS failures leave a normal 192.168 address and working gateway ping. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
          'Wrong. A portal outage cannot remove the laptop\'s own address and gateway. Review Lesson 5 (this lesson), segment reasoning.',
          'Correct. The 169.254 pattern plus a missing gateway is Microsoft\'s documented "couldn\'t get an IP address from your router" signal.',
          'Wrong. Weak signal does not produce this specific addressing signature, and cables do not fix leases. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
        ],
        reviewLessonId: 'm5-l5',
        reviewLessonIdsByOption: [['m5-l2'], ['m5-l5'], [], ['m5-l3']],
      },
      {
        id: 'm5-l5-q3',
        prompt: 'Which report is correctly evidence-based?',
        options: [
          '"The internet is broken; I restarted the laptop, the router, and cleared the DNS cache, and now it works — no idea why."',
          '"Portal down for everyone, please fix urgently." (written from one laptop, no tests run)',
          '"Symptom: portal unreachable on Eval-7 only. Evidence: addressing healthy (192.168.1.57), gateway ping 0% loss, name lookup fails while numeric reachability works, second device on same Wi-Fi loads the portal. Segment: DNS on Eval-7. Fix direction: clear DNS cache with permission, verify DNS settings, retest. Not done: no settings changed, no restart."',
          '"Wi-Fi is slow because of the weather."',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Three changes at once destroyed the evidence; nothing was learned. Review Lesson 5 (this lesson), mistakes list.',
          'Wrong. "For everyone" was asserted from one laptop with no second-device check. Review Lesson 5 (this lesson), second paragraph.',
          'Correct. Symptom, ordered evidence, named segment, fix direction, and an explicit statement of what was left untouched.',
          'Wrong. No measurement supports it, and indoor Wi-Fi range is about walls and interference, not weather. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
        ],
        reviewLessonId: 'm5-l5',
        reviewLessonIdsByOption: [['m5-l5'], ['m5-l5'], [], ['m5-l3']],
      },
    ],
    keyTerms: [
      {
        term: 'Second-device check',
        definition: 'Testing the same service from another device on the same network to separate laptop-specific faults from shared-network or service faults.',
      },
      {
        term: 'Segment',
        definition: 'One stretch of the network path — laptop, local link, router, modem, ISP, or the service — which the routine rules in or out.',
      },
      {
        term: 'Could not find host',
        definition: 'The ping message for a name-lookup (DNS) failure: the name was never translated, so no connection was attempted.',
      },
      {
        term: 'Request timed out',
        definition: 'The ping message for a reachability failure: packets went out but no replies returned.',
      },
      {
        term: 'Rule out',
        definition: 'Removing a segment from suspicion with a specific reading, rather than by guessing.',
      },
      {
        term: 'Simulated scenario',
        definition: 'A clearly labeled invented ticket and outputs used for practice; none of its names or readings are real.',
      },
    ],
    recallCards: [
      {
        id: 'M5L5-RC1',
        front: 'What does the second-device check tell you?',
        back: 'If another device on the same network works, every shared segment (router, modem, ISP, service) is ruled out and the fault is specific to the first device.',
      },
      {
        id: 'M5L5-RC2',
        front: 'What is the difference between "could not find host" and "Request timed out"?',
        back: 'Could not find host = name lookup (DNS) failed before any connection; Request timed out = packets sent but no replies — a reachability failure.',
      },
      {
        id: 'M5L5-RC3',
        front: 'What does a 169.254.x.x address with no gateway line localize the fault to?',
        back: 'Addressing: the laptop never received a DHCP lease from the router.',
      },
      {
        id: 'M5L5-RC4',
        front: 'What five elements belong in a network diagnostic report?',
        back: 'Symptom, ordered evidence readings, the segment at fault, the fix direction, and a statement of what was deliberately not changed.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the diagnostic order, the 169.254.x.x reading, the gateway ping test, and the modem/router restart guidance',
        url: 'https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c',
      },
      {
        title:
          'Microsoft Learn, ping command reference — supports the reachability test and the name-resolution rule used in the case',
        url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping',
      },
      {
        title:
          'Microsoft Learn, ipconfig command reference — supports the addressing readings and the DNS resolver cache behavior',
        url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the case\'s readings are simulated anchors, not measurements of any real network; healthy values on your own equipment may differ in detail but not in pattern.',
    ],
    verifyItems: [
      'Confirm all names, devices, addresses, and outputs in the lesson remain clearly labeled as simulated.',
      'Confirm the routine still uses only read-only commands, with restart and flushdns labeled as later fix steps requiring permission.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm5-capstone',
  title: 'Capstone: Diagnose the Office Connection',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty when a colleague reports that the AI evaluation portal will not load.',
    'Your assignment: complete the five tasks below to localize the failing network segment and produce a report. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — all devices, addresses, websites, and command outputs below are invented for this exercise',
    title: 'Ticket and test bench (both simulated)',
    facts: [
      { label: 'Ticket (simulated)', value: '"The evaluation portal won\'t load on laptop Eval-7. It worked yesterday. Is the internet down?"' },
      { label: 'Basics check (simulated)', value: 'Eval-7 shows Wi-Fi Connected to the office SSID; Airplane mode is off' },
      { label: 'ipconfig on Eval-7 (simulated)', value: 'IPv4 Address: 192.168.1.57; Subnet Mask: 255.255.255.0; Default Gateway: 192.168.1.1' },
      { label: 'ping 192.168.1.1 from Eval-7 (simulated)', value: '4 replies, time about 3 ms, 0% loss' },
      { label: 'ping the portal name from Eval-7 (simulated)', value: '"could not find host"' },
      { label: 'ping a public resolver by number from Eval-7 (simulated)', value: '4 replies, 0% loss' },
      { label: 'Second device (simulated)', value: 'Colleague\'s laptop on the same Wi-Fi loads the portal normally' },
      { label: 'Constraints', value: 'Gather evidence with read-only tests only; no settings changes and no restarts without the owner\'s agreement' },
    ],
  },
  questions: [
    {
      id: 'm5-capstone-t1',
      prompt: 'Task 1 (20%) — Read the ipconfig line. Which statement about Eval-7\'s addressing is correct?',
      options: [
        'Addressing failed: 192.168.1.57 is the fallback pattern.',
        'Addressing is healthy: 192.168.1.57 is a normal private address and 192.168.1.1 (the router) is the default gateway.',
        'The laptop\'s address is 192.168.1.1.',
        'The subnet mask proves DNS is broken.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The DHCP-failure pattern is 169.254.x.x. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
        'Correct. A 192.168.x.x address with a gateway present means DHCP handed out a full working configuration.',
        'Wrong. 192.168.1.1 is the gateway (the router); the laptop is .57. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
        'Wrong. The mask marks which addresses are local; it says nothing about DNS health. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
      ],
      reviewLessonId: 'm5-l2',
      reviewLessonIdsByOption: [['m5-l2'], [], ['m5-l2'], ['m5-l2']],
    },
    {
      id: 'm5-capstone-t2',
      prompt: 'Task 2 (20%) — Interpret the gateway ping. What do the four replies at about 3 ms prove?',
      options: [
        'The portal server is healthy.',
        'The ISP line is working.',
        'The local link between Eval-7 and the router works, ruling out the laptop-to-router segment.',
        'Nothing; gateway pings are meaningless.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The ping never left the local network, so it says nothing about the portal. Review Lesson 1 — Devices, Routers, and Local Networks on local vs internet.',
        'Wrong. The ISP is beyond the router; a gateway ping does not reach it. Review Lesson 4 — Diagnose a Connection with Safe Evidence on nearest-to-farthest order.',
        'Correct. Gateway replies are the read-only proof that the local Wi-Fi link is alive — suspicion moves beyond the router.',
        'Wrong. It is the pivotal middle reading that localizes the fault. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
      ],
      reviewLessonId: 'm5-l4',
      reviewLessonIdsByOption: [['m5-l1'], ['m5-l4'], [], ['m5-l4']],
    },
    {
      id: 'm5-capstone-t3',
      prompt: 'Task 3 (20%) — Read the two pings together: the portal\'s name fails with "could not find host" while a public resolver answers by number. What is the finding?',
      options: [
        'A DNS (name resolution) problem on Eval-7: the numeric path works but names are not being translated.',
        'The Wi-Fi signal is too weak.',
        'The portal is offline worldwide.',
        'Eval-7 never received an IP address.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Microsoft\'s ping documentation gives this rule exactly: address works, name fails = name resolution problem.',
        'Wrong. The gateway ping already proved the local radio link works. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
        'Wrong. The second device on the same network loads the portal; a worldwide outage would fail there too. Review Lesson 5 — Case Study: The AI Evaluation Portal Will Not Load.',
        'Wrong. Task 1 showed a healthy 192.168 address. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
      ],
      reviewLessonId: 'm5-l4',
      reviewLessonIdsByOption: [[], ['m5-l3'], ['m5-l5'], ['m5-l2']],
    },
    {
      id: 'm5-capstone-t4',
      prompt: 'Task 4 (20%) — Use the second-device result. What does the colleague\'s successful laptop add to the diagnosis?',
      options: [
        'Nothing new; the pings already proved everything.',
        'It proves Eval-7\'s hardware is faulty.',
        'It rules out the shared segments — router, ISP, and the portal — confirming the fault is specific to Eval-7.',
        'It proves the office Wi-Fi is on the wrong band.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The pings localize to Eval-7\'s lookups, but the second device is what clears the portal itself from suspicion. Review Lesson 5 — Case Study: The AI Evaluation Portal Will Not Load.',
        'Wrong. Software-level lookups failing says nothing about hardware. Review Lesson 5 — Case Study.',
        'Correct. Shared segments serve both laptops; one working laptop clears them all.',
        'Wrong. Band affects speed and range, not whether names resolve. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
      ],
      reviewLessonId: 'm5-l5',
      reviewLessonIdsByOption: [['m5-l5'], ['m5-l5'], [], ['m5-l3']],
    },
    {
      id: 'm5-capstone-t5',
      prompt: 'Task 5 (20%) — Finish the report. Which closing is correctly evidence-based and safe?',
      options: [
        '"Segment at fault: DNS resolution on Eval-7. Fix direction: with the owner\'s agreement, clear the DNS cache (ipconfig /flushdns), verify DNS settings, retest. Not done: no settings changed, no restart — evidence left live."',
        '"The internet is down; the ISP should be called and the router replaced."',
        '"Fixed: I restarted the router, cleared the DNS cache, and reset Eval-7\'s network settings, so we will never know the cause."',
        '"Eval-7 is broken beyond repair; order a new laptop."',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Named segment, proportionate and reversible fix direction with permission, and an explicit "not done" line preserving evidence.',
        'Wrong. Every shared segment was ruled out by the second device; replacing hardware is not a fix direction. Review Lesson 5 — Case Study and Lesson 1 — Devices, Routers, and Local Networks.',
        'Wrong. Three unrecorded changes at once destroyed the evidence and still taught nothing. Review Lesson 5 — Case Study on fix-one-thing discipline (also Lesson 4 — Diagnose a Connection with Safe Evidence).',
        'Wrong. All evidence points to a correctable software lookup setting, not broken hardware. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm5-l5',
      reviewLessonIdsByOption: [[], ['m5-l5', 'm5-l1'], ['m5-l5', 'm5-l4'], ['m5-l5']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm5-exam',
  title: 'Network Basics Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm5-exam-e1',
      prompt: 'Which device creates and manages the local network and directs traffic between it and the internet?',
      options: [
        'The modem.',
        'The router.',
        'The printer.',
        'The ISP.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The modem connects the home to the ISP line. Review Lesson 1 — Devices, Routers, and Local Networks.',
        'Correct. Router = local network manager and traffic director; often one combined box with the modem.',
        'Wrong. A printer is a device on the LAN, not its manager. Review Lesson 1 — Devices, Routers, and Local Networks.',
        'Wrong. The ISP is the company providing access, not a device in your home. Review Lesson 1 — Devices, Routers, and Local Networks.',
      ],
      reviewLessonId: 'm5-l1',
      reviewLessonIdsByOption: [['m5-l1'], [], ['m5-l1'], ['m5-l1']],
    },
    {
      id: 'm5-exam-e2',
      prompt: 'Why is "local vs internet" the first split to check in any connectivity problem?',
      options: [
        'Because local problems are always cheaper to fix.',
        'Because the internet is always the cause.',
        'Because it halves the search space: if the local path to the router works, suspicion moves beyond the router, and vice versa.',
        'Because local networks never fail.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Cost varies; the point is localization, not price. Review Lesson 1 — Devices, Routers, and Local Networks.',
        'Wrong. The far end is one possibility among several; that is why the split exists. Review Lesson 1 — Devices, Routers, and Local Networks.',
        'Correct. One dividing line turns "the internet is broken" into a named segment.',
        'Wrong. Lesson 4\'s 169.254 case is exactly a local failure. Review Lesson 1 — Devices, Routers, and Local Networks and Lesson 4 — Diagnose a Connection with Safe Evidence.',
      ],
      reviewLessonId: 'm5-l1',
      reviewLessonIdsByOption: [['m5-l1'], ['m5-l1'], [], ['m5-l1', 'm5-l4']],
    },
    {
      id: 'm5-exam-e3',
      prompt: 'Which four settings does DHCP hand a device automatically?',
      options: [
        'Screen brightness, volume, wallpaper, and theme.',
        'IP address, subnet mask, default gateway, and DNS server addresses.',
        'Wi-Fi password, router name, band, and channel only.',
        'Username, password, security questions, and avatar.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Those are device preferences, not network configuration. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
        'Correct. Microsoft describes DHCP as automatic IP configuration, delivered as a renewable lease.',
        'Wrong. Those belong to the router\'s own wireless settings, not the DHCP lease. Review Lesson 2 — IP Addresses, DHCP, and DNS (and Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access for bands).',
        'Wrong. Account details are unrelated to addressing. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
      ],
      reviewLessonId: 'm5-l2',
      reviewLessonIdsByOption: [['m5-l2'], [], ['m5-l2', 'm5-l3'], ['m5-l2']],
    },
    {
      id: 'm5-exam-e4',
      prompt: 'What does DNS do?',
      options: [
        'Assigns your laptop its IP address.',
        'Carries packets between your router and the ISP.',
        'Encrypts Wi-Fi traffic.',
        'Translates names like learn.microsoft.com into the IP addresses packets are delivered to.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. That is DHCP. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
        'Wrong. Carrying packets is the job of routers and links; DNS is a lookup performed beforehand. Review Lesson 2 — IP Addresses, DHCP, and DNS and Lesson 1 — Devices, Routers, and Local Networks.',
        'Wrong. Encryption is a Wi-Fi security feature, separate from name lookup. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
        'Correct. Microsoft defines DNS as the standard protocol mapping names to numeric addresses.',
      ],
      reviewLessonId: 'm5-l2',
      reviewLessonIdsByOption: [['m5-l2'], ['m5-l2', 'm5-l1'], ['m5-l2'], []],
    },
    {
      id: 'm5-exam-e5',
      prompt: 'Your video call stutters only in the far room; the router is two walls away. Which explanation fits Microsoft\'s guidance?',
      options: [
        'The ISP slows your line when you walk around.',
        'The laptop forgot its IP address while moving.',
        'Wi-Fi is radio: walls and distance weaken the signal, and the farther-reaching 2.4 GHz band may serve that room better.',
        'The portal limits video quality by room.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Providers do not follow you around the home; location-dependent symptoms are local physics. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
        'Wrong. DHCP leases do not depend on which room you sit in. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
        'Correct. Distance and obstacles are the documented causes, and band choice is the documented lever.',
        'Wrong. A service cannot know your room; the local signal pattern explains it. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
      ],
      reviewLessonId: 'm5-l3',
      reviewLessonIdsByOption: [['m5-l3'], ['m5-l2'], [], ['m5-l3']],
    },
    {
      id: 'm5-exam-e6',
      prompt: 'What does the Windows label "Connected — No internet" report?',
      options: [
        'The local Wi-Fi link works, but the small test request Windows sends to an internet server got no answer.',
        'The laptop is not connected to any network.',
        'The Wi-Fi password is wrong.',
        'The router needs a longer Ethernet cable.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Connected describes the local link; No internet describes the onward path — the local-vs-internet split made visible.',
        'Wrong. "Connected" explicitly says the local link exists. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
        'Wrong. A wrong password prevents connection entirely. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
        'Wrong. Cabling does not follow from this label; the label separates local from internet. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access and Lesson 1 — Devices, Routers, and Local Networks.',
      ],
      reviewLessonId: 'm5-l3',
      reviewLessonIdsByOption: [[], ['m5-l3'], ['m5-l3'], ['m5-l3', 'm5-l1']],
    },
    {
      id: 'm5-exam-e7',
      prompt: 'In the safe diagnostic routine, what is the correct order?',
      options: [
        'Restart the router, then ping the website, then check Airplane mode, then run ipconfig.',
        'Ping the website, then restart the router, then read ipconfig.',
        'Run ipconfig /flushdns first, then look at the Wi-Fi icon.',
        'Check the basics (Wi-Fi on, Airplane mode off, right SSID), read ipconfig, ping the gateway, then compare name vs number.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Restarting first erases the live evidence, and basics come before any command. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
        'Wrong. Testing only the far end cannot localize anything, and restarting is a fix step, not a reading. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
        'Wrong. Clearing the cache changes state before any evidence exists. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
        'Correct. Nearest to farthest, read-only throughout: eyes, addressing, gateway, then the DNS contrast.',
      ],
      reviewLessonId: 'm5-l4',
      reviewLessonIdsByOption: [['m5-l4'], ['m5-l4'], ['m5-l4'], []],
    },
    {
      id: 'm5-exam-e8',
      prompt: 'ping 192.168.1.1 replies fine; ping followed by a website\'s name fails with "could not find host." What is the finding?',
      options: [
        'A name-resolution (DNS) problem; the network path itself is working.',
        'A dead router.',
        'A DHCP failure.',
        'A weak Wi-Fi signal.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Microsoft\'s ping documentation: address works, name fails = name resolution problem.',
        'Wrong. The gateway ping proves the router answers. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
        'Wrong. A DHCP failure would show a 169.254 address and the gateway ping would fail too. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
        'Wrong. The gateway replies prove the local link is fine. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access.',
      ],
      reviewLessonId: 'm5-l4',
      reviewLessonIdsByOption: [[], ['m5-l4'], ['m5-l2'], ['m5-l3']],
    },
    {
      id: 'm5-exam-e9',
      prompt: 'A colleague\'s laptop on the same Wi-Fi loads the portal while Eval-7 fails its name lookups. What does this rule out?',
      options: [
        'Nothing — every device has its own router.',
        'Only the laptop\'s keyboard.',
        'The shared segments: router, modem, ISP, and the portal service itself.',
        'Eval-7 entirely — the fault must be shared.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Both laptops share one router and one internet path. Review Lesson 1 — Devices, Routers, and Local Networks and Lesson 5 — Case Study.',
        'Wrong. The comparison concerns the network path, not peripherals. Review Lesson 5 — Case Study: The AI Evaluation Portal Will Not Load.',
        'Correct. Anything shared that works for one device is cleared; the fault is specific to Eval-7.',
        'Wrong. The logic runs the other way: the working laptop clears the shared path and points at Eval-7. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm5-l5',
      reviewLessonIdsByOption: [['m5-l1', 'm5-l5'], ['m5-l5'], [], ['m5-l5']],
    },
    {
      id: 'm5-exam-e10',
      prompt: 'Which closing belongs in an evidence-based network report?',
      options: [
        '"I restarted everything and it works now; cause unknown."',
        '"Segment at fault, evidence readings in order, fix direction, and a statement of what was deliberately left unchanged."',
        '"The internet was down, trust me."',
        '"Please replace the laptop, the router, and the ISP."',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Bulk restarts destroy evidence and teach nothing. Review Lesson 5 — Case Study: The AI Evaluation Portal Will Not Load.',
        'Correct. That is the report discipline from Lessons 4 and 5: readings, segment, direction, and what was not done.',
        'Wrong. A conclusion with no readings cannot be acted on or verified. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
        'Wrong. Replacing everything is neither evidence-based nor proportionate. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm5-l5',
      reviewLessonIdsByOption: [['m5-l5'], [], ['m5-l4'], ['m5-l5']],
    },
  ],
}
