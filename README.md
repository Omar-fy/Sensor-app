# Rooted Core
## Overview and Aims

Rooted Core explores how environmental and community data can reveal relationships between human and natural systems through sustainable, artistic, and technical design. The project creates a network of small, sustainable sensor-based artifacts placed at natural points between Southampton and Winchester, including St Catherine's Park, the Common, and two sites along the River Itchen. These devices collect environmental data such as sound, humidity, temperature, and flow vibration and store the readings in a SQL database. The database functions as a community-built archive, preserving local stories of ecological presence, care, and transformation.

## Real-World Concern

The project addresses environmental degradation and the loss of ecological awareness in local communities. Drawing on the research perspective of Kari Kraus and students in Broken/Beautiful: Black Life and the Archive, Rooted Core considers how community-built databases can preserve stories and experiences that are often overlooked. The work explores climate change and eco-racism, examining how communities are affected by ecological consequences that they did not create. Rooted Core focuses on local ecosystems in Southampton and Winchester while providing opportunities for broader comparisons, such as underprivileged areas in Birmingham and London.

## Research Questions

How can sustainable, collective technologies make visible the quiet interactions between human and natural ecosystems along the River Itchen?

How can community-built archives do more than store data by creating shared narratives about coexistence and ecological care?

## Design Exploratory Approaches

Build small eco-sensing artifacts to gather and share environmental data.

Connect devices via distributed networks using ESP32 nodes or TinyML.

Translate raw data into visual, tactile, or audible forms through a skeleton globe made from sustainable materials.

Use a SQL database as a digital memory of the river’s ecological conditions, allowing interaction through a digital display that shows data patterns related to species changes, weather, and biosphere conditions.

## Program Tools for Investigation

### Raspberry Pi

Central node that runs Python scripts to collect and store sensor data from ESP32 or Arduino nodes.

Manages a SQLite or MySQL database.

Hosts a local web interface for visualizing river stories and reflections.

### ESP32 / Similar Nodes

Collect temperature, sound, light, humidity, and vibration data.

Transmit data to the central Raspberry Pi using Wi-Fi or mesh networks.

Control small motors to move lightweight materials in response to data patterns.

### Arduino

Drives light patterns based on sensor readings.

## Hardware

Raspberry Pi for data processing and display

ESP32 or TinyML for environmental sensing

Arduino for motor and LED control

SQL database for storing collected data

## Integration with Physical Materials

Waste 3D printer vinyl used for kinetic ribbons and fillings

Cutout plastic paper bags for structure and led holding

Found metal for durability and grounding

Each artifact combines craft and electronics, such as a vinyl sculpture with embedded sensors that moves with collected environmental data. Servo-driven movement or LED glow makes the data perceptible, inviting bystanders to engage with the ecosystem.

## Installation Reflection

The physical installation manifests Rooted Core’s conceptual framework through form, material, and light. The installation is a halved porous globe exposing a recycled PLA interior. Holes in the surface suggest leakage and erosion, echoing environmental instability and delayed consequences. Recycled PLA accumulates visibly within the globe, functioning as a repository of past actions. Partial coverings of plastic bags reference global pollution and reveal imbalance.

LEDs powered by Arduino blink upward continuously, creating rhythm and a sense of autonomous signaling. Seven foam elements pierce the globe, representing nations that contribute disproportionately to environmental damage. The installation embodies distributed responsibility, accumulating damage, and systemic persistence.

## How to Run

The application has been built from the dist/ folders for both TSX files and uploaded to Netlify. Kiosk mode for LED screen installations is detailed in the setup guide PDF in the hardware section.

Web interface with personal readings: [here](https://rooted-core-aac48e.netlify.app/)

Educational mobile game: [here](https://nature-detective-9f8419.netlify.app/)

QR codes for the app are available in the media folder.
