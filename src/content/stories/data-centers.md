---
# DRAFT, the full example of a sources page. Not published: `draft: true` keeps it out of production builds.
# Claims are the "Hear" column of Script 1 in the Cheyenne data centers story doc
# (https://claude.ai/code/artifact/a271befb-aa8d-4ec7-a330-9b80e653a609, tab "Script 1: Wyoming data centers,
# explained", read 2026-11-17, rev 3650), spelling fixed only. Records are the links in that table's Source column.
# Before publishing: replace each claim with the words as said in the posted video, add `at:` timestamps from the
# posted cut, add `video:` ids, set the date to the post date, and remove `draft`.
slug: data-centers
title: Wyoming data centers, explained
place: cheyenne
placeName: Cheyenne, Wyo.
date: 2026-10-27
draft: true
summary: >-
  Thirty sites on our map in and around Cheyenne: 23 data centers (10 running, 3 being built, 6 approved,
  4 proposed), four related sites built for them (two gas plants, a worker camp and a staging lot), and three
  that don't count. Each thing the video says is listed below with the record it rests on.
still: /stills/data-centers.jpg
stillAlt: Satellite view of Meta's Cheyenne data center site in the High Plains Business Park, outlined in amber, Aug. 5, 2026
stillCredit: Contains modified Copernicus Sentinel-2 data, Aug. 5, 2026
sources:
  - claim: These are sites currently operating
    note: >-
      Ten running: Microsoft North Range, Business Parkway and Bison; the NCAR-Wyoming Supercomputing Center;
      EchoStar; Lunavi; CleanSpark's two bitcoin sites; Cogent/Sprint; Crypto Knight West. The city marks its own
      as active in its data center layer.
    records:
      - title: City of Cheyenne, data center map layer
        url: https://services1.arcgis.com/e5t4ywWgRBNUuDeU/arcgis/rest/services/Data_Centers/FeatureServer/2
  - claim: These are being built
    note: >-
      Three data centers have state air permits to build. A fourth permit, the Tallgrass and Crusoe Cheyenne
      Power Hub, is a power plant for a data center campus: a related site, not a data center.
    records:
      - title: Wyoming DEQ air permit P0036881, Goat Systems Data Center, Cheyenne (Meta's Project Cosmo)
        date: May 28, 2024
        locator: openair.wyo.gov, Permits, Facility ID F031218
      - title: Wyoming DEQ air permit P0040265, Project Steamboat CYS01 (Related Digital)
        date: Dec. 15, 2025
        locator: openair.wyo.gov, Permits, Facility ID F032268
      - title: Wyoming DEQ air permit P0039804, Cheyenne 5 MW Data Center (Project Mint)
        date: May 15, 2025
        locator: openair.wyo.gov, Permits, Facility ID F032118
      - title: Wyoming DEQ air permit P0040709, Cheyenne Power Hub
        date: July 2, 2026
        locator: openair.wyo.gov, Permits, Facility ID F032395
  - claim: These have been approved
    note: >-
      Seven sites. Microsoft's 34-acre staging lot is a related site, so six of them are data centers.
    records:
      - title: Laramie County commissioners, Google Tembo permit approved 4-0
        url: https://laramiecounty.legistar1.com/laramiecounty/attachments/688c2d38-b259-4541-86eb-36f31934d86e.pdf
        date: Sept. 10, 2026
      - title: Cheyenne City Council minutes, Microsoft Highlands annexed 6-3 and Read Land rezoned for a data center
        url: https://cheyenne.granicus.com/MinutesViewer.php?view_id=5&clip_id=1120&doc_id=d925adb7-8538-11f1-bb61-005056a89546
        date: July 13, 2026
      - title: Cheyenne City Council minutes, Microsoft's 34-acre staging lot annexed and zoned
        url: https://cheyenne.granicus.com/MinutesViewer.php?view_id=5&clip_id=1124&doc_id=8391317d-9696-11f1-bb61-005056a89546
        date: Aug. 10, 2026
      - title: Laramie County commissioners, Vantage Latigo zone change approved 5-0
        url: https://laramiecounty.legistar1.com/laramiecounty/attachments/425afb4a-648e-4573-b4a6-89904eec676f.pdf
        date: Sept. 1, 2026
      - title: Cheyenne City Council minutes, Cox Ranch annexed 7-2
        url: https://cheyenne.granicus.com/MinutesViewer.php?view_id=5&clip_id=1137&doc_id=be889e37-c1a9-11f1-89ef-005056a84798
        date: Sept. 28, 2026
      - title: Cheyenne City Council minutes, Orchard Hills annexed 7-2
        url: https://cheyenne.granicus.com/MinutesViewer.php?view_id=5&clip_id=1139&doc_id=72a43c3d-cbf8-11f1-89ef-005056a84798
        date: Oct. 12, 2026
  - claim: With a labor housing site for building these on hold
    note: >-
      Iron Guard Workforce Housing, 800 units for up to 5,600 workers, a related site. County commissioners
      postponed it indefinitely, 5-0.
    records:
      - title: Laramie County commissioners, Iron Guard Workforce Housing postponed indefinitely
        url: https://laramiecounty.legistar1.com/laramiecounty/attachments/181daf4a-9bd6-4c32-bf08-459a4a5ec69e.pdf
        date: June 16, 2026
  - claim: And one project being outright denied
    note: Hereford Ranch. The council's rezoning vote failed 4-5.
    records:
      - title: Cheyenne City Council minutes, Hereford Ranch rezoning fails 4-5
        url: https://cheyenne.granicus.com/MinutesViewer.php?view_id=5&clip_id=1137&doc_id=be889e37-c1a9-11f1-89ef-005056a84798
        date: Sept. 28, 2026
  - claim: Outside of Cheyenne there are these two huge Prometheus sites
    note: >-
      Evanston (the Atlas Data Center) and Casper, 1,250 MW each. Uinta County approved the Evanston permit
      unanimously; Natrona County commissioners heard an introduction and took no action.
    records:
      - title: Cowboy State Daily, Prometheus pushes ahead on Wyoming data centers
        url: https://cowboystatedaily.com/2026/08/25/prometheus-pushes-ahead-on-32b-wyoming-data-centers-as-legal-challenge-fades/
        date: Aug. 25, 2026
      - title: Uinta County letter on the Evanston permit (scanned PDF in the DEQ file)
        url: https://openair.wyo.gov/filestore/Facilities/F032921/Applications/20039/794602.pdf
        date: June 18, 2026
      - title: Cowboy State Daily, Prometheus outlines Natrona County project to commissioners
        url: https://cowboystatedaily.com/2026/09/02/prometheus-data-center-developers-outline-natrona-county-project-to-commissioners/
        date: Sept. 2, 2026
      - title: Natrona County commissioners minutes
        url: https://www.natronacounty-wy.gov/AgendaCenter/ViewFile/Minutes/_09012026-1453
        date: Sept. 1, 2026
  - claim: And these smaller ones
    note: >-
      Smaller by what is filed: Site Layer 4's megawatts are not public, and Aethel's only filing is a 1 MW site
      with eight gas backup engines. Cowboy State Daily reported Aethel as a $66 billion project.
    records:
      - title: Platte County commissioners minutes, Site Layer 4 rezoning
        url: https://www.plattecountywyoming.com/meetingfiles/101003/minutes/1a17b096aa20495c9ddd1fa663f63027.pdf
        date: Sept. 2, 2026
      - title: Wyoming DEQ air application A0019914, Aethel near Lost Cabin
        url: https://openair.wyo.gov/filestore/Facilities/F032793/Applications/19787/781224.pdf
        date: July 15, 2026
      - title: Cowboy State Daily, Fremont County and the $66 billion data center project
        url: https://cowboystatedaily.com/2026/10/08/mind-boggling-fremont-county-coming-to-grips-with-66b-data-center-project/
        date: Oct. 8, 2026
  - claim: The largest one so far is a 1.8GW site from Google
    note: >-
      1.8 GW is the size Tallgrass and Crusoe announced for Project Jade. The county named Google, as Jupiter Star
      Holdings, the owner. It is the largest on our statewide list.
    records:
      - title: AP, Cheyenne to host massive AI data center
        url: https://www.click2houston.com/business/2025/07/28/cheyenne-to-host-massive-ai-data-center-using-more-electricity-than-all-wyoming-homes-combined/
        date: July 28, 2025
      - title: Laramie County memo naming the Project Tembo owner
        url: https://www.laramiecountywy.gov/files/sharedassets/public/v/1/county/public-notice/project-tembo-memo-07082026.pdf
        date: July 8, 2026
      - title: Black Hills Corp., exhibit 99 to its SEC filing
        url: https://www.sec.gov/Archives/edgar/data/1130464/000119312526335259/bkh-ex99.htm
        date: Aug. 2026
  - claim: >-
      We measure the size of these things in GW instead of something like square feet because that's what these
      things are built to consume
    note: A local example of the convention. Black Hills describes Google's site as a 1.8 GW data center project.
    records:
      - title: Black Hills Corp., exhibit 99 to its SEC filing
        url: https://www.sec.gov/Archives/edgar/data/1130464/000119312526335259/bkh-ex99.htm
        date: Aug. 2026
  - claim: These computers are not all strictly for AI use. There are other types of data centers
    note: A Cheyenne example of a kind that is not AI. NCAR scientists use the supercomputing center for climate research.
    records:
      - title: Data Center Knowledge, Microsoft win puts Wyoming on the map
        url: https://www.datacenterknowledge.com/hyperscalers/microsoft-win-puts-wyoming-on-the-map
        date: Apr. 10, 2012
  - claim: Some have computers companies rent to run things, also known as cloud services
    note: Microsoft's campuses in Cheyenne serve its cloud.
    records:
      - title: Microsoft Azure blog, Microsoft expands cloud services with two new datacenters in Wyoming
        url: https://azure.microsoft.com/en-us/blog/microsoft-expands-cloud-services-with-two-new-datacenters-in-wyoming/
  - claim: >-
      And then others have computers that are used to create or train AI models, or computers that run the AI
      models you ask questions to
    note: Black Hills calls Meta's Cheyenne site its new AI data center.
    records:
      - title: Black Hills Corp., exhibit 99 to its SEC filing
        url: https://www.sec.gov/Archives/edgar/data/1130464/000119312526335259/bkh-ex99.htm
        date: Aug. 2026
  - claim: Cheyenne also has a fourth kind of data center. This one is used to mine bitcoin
    note: >-
      CleanSpark runs two bitcoin mines here, North Range and Campstool, and the city lists Crypto Knight West as
      active. Cheyenne's utility made a special rate for miners using 10 MW or more in 2019.
    records:
      - title: Laramie Boomerang, company moves into former crypto mine
        url: https://www.wyomingnews.com/laramieboomerang/news/company-moves-into-former-crypto-mine-that-biden-ordered-to-leave-for-national-security-concerns/article_3c426218-77bc-11ef-b609-9fd23b213e3d.html
        date: Sept. 2024
      - title: Blockchain Interruptible Service tariff sheets (Wyoming Legislature committee file)
        url: https://wyoleg.gov/InterimCommittee/2021/S19-20210921CLFPd.b.aBHEBlockchainTariff.pdf
  - claim: So easier to keep all the computers in these data centers cool
    note: >-
      Gov. Mead said in 2012 that the state's cool climate lowers data center costs, and that incentives mattered
      too. Mayor Collins told Cowboy State Daily climate is a big factor in attracting data centers.
    records:
      - title: Data Center Knowledge, Microsoft win puts Wyoming on the map
        url: https://www.datacenterknowledge.com/hyperscalers/microsoft-win-puts-wyoming-on-the-map
        date: Apr. 10, 2012
      - title: Cowboy State Daily, Cheyenne farmers worry a huge data center will use their irrigation water
        url: https://cowboystatedaily.com/2025/03/07/cheyenne-farmers-worry-huge-data-center-will-suck-up-their-irrigation-water/
        date: Mar. 7, 2025
  - claim: >-
      Water, of course, plays a big role in the cooling. In theory, because it's cooler in Cheyenne, it would use
      less water to cool them
    note: >-
      Microsoft's Jonathan Noble told lawmakers evaporative cooling runs less than 10% of the year. The city says
      closed-loop systems are filled once and topped off every few years.
    records:
      - title: Cowboy State Daily, as data centers boom, Wyomingites want to know where the water's coming from
        url: https://cowboystatedaily.com/2026/05/08/as-data-centers-boom-wyomingites-want-to-know-where-the-waters-coming-from/
        date: May 8, 2026
      - title: City of Cheyenne, Data Centers page
        url: https://www.cheyennecity.org/Your-Government/Departments/Planning-and-Development-Department/Data-Centers
  - claim: The city reports data centers in Cheyenne used 93 million gallons in 2025
    note: About 255,000 gallons a day.
    records:
      - title: City of Cheyenne, Data Centers page
        url: https://www.cheyennecity.org/Your-Government/Departments/Planning-and-Development-Department/Data-Centers
  - claim: That is somewhere between 1 and 2% of all water used in the city
    note: >-
      The city's own figure is about 2%. Cheyenne LEADS's fact sheet says 1.2%, and the same sentence on its web
      page said 2.2% when we read it.
    records:
      - title: City of Cheyenne, Data Centers page
        url: https://www.cheyennecity.org/Your-Government/Departments/Planning-and-Development-Department/Data-Centers
      - title: Cheyenne LEADS, data center fact sheet
        url: https://cheyenneleads.org/wp-content/uploads/2026/04/Data-Center-Facts-April-14-2026.pdf
        date: Apr. 14, 2026
      - title: Cheyenne LEADS, data centers page
        url: https://cheyenneleads.org/why-cheyenne/data-centers/
        date: read Oct. 12, 2026
  - claim: >-
      Water pollution has already been an issue. This mystery company that owns Meta's site was fined $10,000
      for contaminating city waste water, thankfully it wasn't drinking water
    note: >-
      The Board of Public Utilities fined Goat Systems LLC, which owns Meta's site. Its state filings list 1 Meta
      Way as its office, but no record says Meta owns it. The bacterium went from the site's discharge into the
      sewer and the city's reuse water.
    records:
      - title: Goat Systems LLC, notice of appeal and request for hearing, Board of Public Utilities
        url: https://wyofile.com/wp-content/uploads/2026-07-13-Goat-Systems-LLC-Notice-of-Appeal-and-Request-for-Hearing-Board-of-Public-Utilities.pdf
        date: July 13, 2026
      - title: Wyoming Secretary of State, Goat Systems LLC filing
        url: https://wyobiz.wyo.gov/Business/FilingDetails.aspx?eFNum=143113016163088076062061225236024176161091107146
      - title: Board of Public Utilities timeline
        url: https://wyofile.com/wp-content/uploads/Meta-BOPU-Timeline.pdf
        date: July 20, 2026
  - claim: But some of that water was headed for reuse on Prairie View Golf Course
    note: >-
      More than headed for it. The course was irrigated from Prairie View Pond overnight March 21-22, a reuse
      sample came back positive March 22, and the course was watered from the pond again March 24-25.
    records:
      - title: Board of Public Utilities timeline
        url: https://wyofile.com/wp-content/uploads/Meta-BOPU-Timeline.pdf
        date: July 20, 2026
  - claim: They did pay, but are now appealing
    note: >-
      Goat Systems paid the $10,000 under protest and without admitting liability on July 13, and asked the board
      to reconsider.
    records:
      - title: Goat Systems LLC, notice of appeal and request for hearing, Board of Public Utilities
        url: https://wyofile.com/wp-content/uploads/2026-07-13-Goat-Systems-LLC-Notice-of-Appeal-and-Request-for-Hearing-Board-of-Public-Utilities.pdf
        date: July 13, 2026
  - claim: >-
      With electricity the utilities say that the data centers will be responsible for paying for use and
      utility upgrades
    note: >-
      Microsoft pays for the $39 million Bronco substation, and Crusoe's companies for the Robinson substation.
    records:
      - title: Cowboy State Daily, how Black Hills Energy is preparing for power-hungry data centers
        url: https://cowboystatedaily.com/2026/06/22/how-black-hills-energy-is-preparing-for-surge-of-power-hungry-wyoming-data-centers/
        date: June 22, 2026
      - title: Wyoming PSC notice, Bronco substation, docket 20003-266-EN-26
        locator: Wyoming PSC document management system, docket 20003-266-EN-26
      - title: Wyoming PSC notice, Robinson substation, docket 20003-263-EN-26
        locator: Wyoming PSC document management system, docket 20003-263-EN-26
  - claim: >-
      Microsoft is for sure on the hook for the substations that were installed, even if they leave. But the
      Google and Meta contracts aren't public
    note: >-
      The PSC's Sweetgrass order says Microsoft agreed to pay the project's costs over 15 years, and if it leaves
      early the project's net book value is due at once. The Google and Meta contracts are not public.
    records:
      - title: Wyoming PSC order on the Sweetgrass Project
        url: https://wyomingdigitalcollections.ptfs.com/aw-server/rest/product/purl/WSL/s/992d6e04-d386-42cd-ac75-e0c9ad97edaf
        date: Dec. 10, 2021
---
