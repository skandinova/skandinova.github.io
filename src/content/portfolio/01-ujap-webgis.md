---
title: Umm Al-Jimal Web GIS Application
order: 1
tools: [Mergin Maps, Python, FastAPI, GeoPandas, Leaflet]
image: /images/ujap-app.gif
imageAlt: Animated GIF showing usage of the Umm Al-Jimal web app
link:
  label: View on GitHub
  href: https://github.com/skandinova/ujap-webgis
---

During my master's program at CSULB, I worked with the Umm Al-Jimal historical site in Jordan to help create a data system for archaeological field workers. Field workers add and edit data through the Mergin Maps mobile app on iPads. The web app's backend accesses that data directly through the Mergin Maps server, converts it to GeoJSON with GeoPandas, then serves it through FastAPI. The frontend uses Leaflet.js so users can explore and interact with the data.
