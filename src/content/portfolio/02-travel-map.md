---
title: Travel Map
order: 2
tools: [Field Maps, Maps SDK for JavaScript, Arcade]
image: /images/travel-map.PNG
imageAlt: Screenshot of the Travel Map
link:
  label: Open the map
  href: /map
---

A simple ArcGIS Maps SDK for JavaScript application where I upload pictures from my trips with their locations shown on a map. I started with the Geotagged Photos to Points tool in ArcGIS Pro to create a point feature class from photos taken on my iPhone over the years, then uploaded it to ArcGIS Online. I add new photos with the Field Maps mobile app. The popups use an Arcade expression to convert coordinates to DMS format.
