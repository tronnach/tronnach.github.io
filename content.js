// Edit text and media here, or use the editor. Blank media and code sections stay out of the visitor view.
window.PORTFOLIO = {
  "name": "Daniel Ronnachatchai",
  "discipline": "Mechanical Engineering Portfolio",
  "university": "George Mason University",
  "degree": "B.S. in Mechanical Engineering",
  "graduation": "Expected May 2027",
  "location": "Fairfax, Virginia",
  "email": "tronnach@gmu.edu",
  "linkedin": "https://www.linkedin.com/in/tronnach/",
  "scholar": "https://scholar.google.com/citations?user=h0VoHsgAAAAJ&hl=en",
  "resume": "files/resume-winter-2026-dec22.pdf",
  "resumePreview": "media/resume-winter-2026-dec22.png",
  "theme": {
    "page": "#fafaf9",
    "paper": "#ffffff",
    "ink": "#1d1e20",
    "soft": "#595b5d",
    "dark": "#18191b",
    "title": "Montserrat",
    "body": "DM Sans",
    "spacing": 1,
    "shade": 42,
    "mono": false
  },
  "slides": [],
  "featured": [
    "thermal-interfaces",
    "cart-control",
    "radar-tracking",
    "vehicle-impact"
  ],
  "intro": "My name is Daniel, and I am a senior Mechanical Engineering student at George Mason University. I enjoy applying the theories and skills I’ve learned in the classroom to real world, hands on projects. Some of my favorite classes are FEA, Mechatronics, Fluid Mechanics, and Calculus 2.",
  "about": "Outside of the classroom, I like to eat, hang out with my friends, and travel. Below are some pictures of my life and the people who make it complete!",
  "gallery": [
    {
      "src": "media/ping-pong.jpg",
      "alt": "Ping-pong"
    },
    {
      "src": "media/basketball.jpg",
      "alt": "Basketball"
    },
    {
      "src": "media/hot-pot.jpg",
      "alt": "Hotpot"
    },
    {
      "src": "media/gym.jpg",
      "alt": "Lift"
    },
    {
      "src": "media/friends.jpg",
      "alt": "Hangout"
    },
    {
      "src": "media/kbbq.jpg",
      "alt": "Korean BBQ"
    },
    {
      "src": "media/taormina.webp",
      "alt": "Taormina",
      "showCaption": false
    },
    {
      "src": "media/boston-harbor.webp",
      "alt": "Boston Harbor",
      "showCaption": false
    },
    {
      "src": "media/disneyland.webp",
      "alt": "Disneyland",
      "showCaption": false
    }
  ],
  "experience": [
    {
      "role": "Material Science Research Assistant",
      "place": "Advanced Materials and Manufacturing Lab (AMML)",
      "time": "Sep 2025 – Jan 2026",
      "logo": "media/gmu-cec.png",
      "alt": "George Mason University College of Engineering and Computing"
    },
    {
      "role": "Microfluidics Research Assistant",
      "place": "Rezai Laboratory",
      "time": "Jan 2026 – May 2026",
      "logo": "media/gmu-cec.png",
      "alt": "George Mason University College of Engineering and Computing"
    },
    {
      "role": "Mechanical Engineer Intern",
      "place": "Leidos",
      "time": "Jan 2027 – Present",
      "logo": "media/leidos.svg",
      "alt": "Leidos"
    }
  ],
  "skills": [
    {
      "title": "Design & fabrication",
      "text": "Autodesk Inventor, AutoCAD, FDM and SLA 3D printing, laser cutting"
    },
    {
      "title": "Finite Element Analysis (FEA)",
      "text": "ANSYS Mechanical, Explicit Dynamics, MATLAB, Simulink, Excel"
    },
    {
      "title": "Programming & electronics",
      "text": "Arduino C/C++, MicroPython, Python, sensors and motor control"
    }
  ],
  "projects": [
    {
      "id": "integrated-robotics",
      "title": "Integrated Robotics Control",
      "category": "Mechatronics",
      "tools": "",
      "setting": "Arduino, Ultrasonic sensor, Servo Motors, RF Modules, TT Motors",
      "summary": "We built a three-wheel robot that could turn around on its own, navigate an obstacle course by an RF controller, and retrieve an object back to the starting line.",
      "cover": "media/robot-lab.jpg",
      "alt": "Our robot and handheld radio controller on the workbench.",
      "crop": "robot",
      "sections": [
        {
          "heading": "Turning at a wall",
          "body": "We used an ultrasonic sensor to detect a wall within 18 cm. The code briefly reverses one wheel to pivot the robot, then uses the outbound travel time to estimate the return trip. We missed filming the successful run, so this clip shows one of our trials.",
          "images": [],
          "video": "Cd0m2MsYe10",
          "filename": "wall-turn.ino",
          "code": "#include <NewPing.h>\n#define trig 5\n#define echo 6\n#define MAX_DISTANCE 400\nNewPing sonar(trig, echo, MAX_DISTANCE);\n\n#include <Wire.h>\n#include <Adafruit_MotorShield.h>\n#include \"utility/Adafruit_MS_PWMServoDriver.h\"\n\nAdafruit_MotorShield AFMS = Adafruit_MotorShield();\n\nAdafruit_DCMotor *lMotor = AFMS.getMotor(1);\nAdafruit_DCMotor *rMotor = AFMS.getMotor(4);\nint speed = 150;\n\nvoid setup()\n{\n  Serial.begin(9600);\n  AFMS.begin();\n  // Set the speed to start, from 0 (off) to 255 (max speed)\n  lMotor->setSpeed(speed);\n  rMotor->setSpeed(speed-34);\n  lMotor->run(FORWARD);\n  rMotor->run(FORWARD);\n}\n\nvoid loop()\n{\n  unsigned long timer = millis(); //time of travel to wall\n  int sonarval = sonar.ping_cm();\n  Serial.println(sonarval);\n\n  if (sonarval <= 18 && sonarval > 0){  //condition to begin the U-Turn\n    //change direction of l-wheel to make u-turn\n    lMotor->run(RELEASE);\n    rMotor->run(RELEASE);\n    delay(500);\n\n    lMotor->run(BACKWARD);\n    rMotor->run(FORWARD);\n    delay(425); //time required to complete the turn (can change)\n\n    lMotor->run(FORWARD);\n    rMotor->run(FORWARD);\n    delay(timer+350);\n\n    lMotor->run(RELEASE);\n    rMotor->run(RELEASE);\n  }\n}\n"
        },
        {
          "heading": "Obstacle Course",
          "body": "This part required us to remotely control the robot through an obstacle course. This required using the RF controller to send data from the transmitter RF (which is the joycon) to the receiver RF (the robot). After sending the data, it's a matter of coding the correct speed and the direction of the TT Motors.\n\n",
          "images": [],
          "video": "eQJRk0BP16w",
          "filename": "course-receiver.ino",
          "code": "#include <Wire.h>\n#include <Adafruit_MotorShield.h>\n#include \"utility/Adafruit_MS_PWMServoDriver.h\"\n#define x_axis A1\n#define y_axis A0\n#include <SPI.h>\n#include <nRF24L01.h>\n#include <RF24.h>\n#define CE_PIN 9\n#define CSN_PIN 8\n\nAdafruit_MotorShield AFMS = Adafruit_MotorShield();\nAdafruit_DCMotor *myMotor1 = AFMS.getMotor(4);\nAdafruit_DCMotor *myMotor2 = AFMS.getMotor(1);\n\nRF24 radio(CE_PIN, CSN_PIN);\nconst byte address[6] = \"DM330\";\n\nvoid setup() {\n  AFMS.begin();// intiitlzie shield\n  while (!Serial);\n    Serial.begin(9600);\n  radio.begin();\n\n  //set the address\n  radio.openReadingPipe(0, address);\n\n  //Set module as receiver\n  radio.startListening();\n\n}\n\nvoid loop() {\n\n  if (radio.available())\n  {\n    int joystick[2];\n    radio.read(&joystick, sizeof(joystick));\n    int x=joystick[0];\n    int y= joystick[1];\n\n    Serial.print(x);\n    Serial.print(\",\");\n    Serial.println(y);\n\n    if ((x<=1023&& x>1000)&& (y<700&&y>=520)){//straight\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(150);// both wheels need to be same speed\n      myMotor2->setSpeed(150);// both wheels need to be same speed\n\n    }\n    else if ((y<=1023&&y>1000) && (x<600&&x>500)){//sharp right turn\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(1);//right wheel needs to be very slow\n      myMotor2->setSpeed(150);// left wheel needs to be faster\n    }\n    else if ((y>=0&&y<=100) && (x<600&&x>500)){//sharp left turn\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(150);//right wheel needs to be faster\n      myMotor2->setSpeed(1);}//left wheel slower\n\n    else if ((y<=1023&&y>=1000) && (x<=1023&&x>800)){//forward right\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(75);\n      myMotor2->setSpeed(150);}\n\n    else if ((x<=1023&&x>=1000) && (y<400&&y>=0)){//forward left\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(150);\n      myMotor2->setSpeed(75);}\n\n    else if ((x>=0&&x<=100) && (y<700&&y>500)){//backwards\n      myMotor1->run(BACKWARD);//right wheel\n      myMotor2->run(BACKWARD);//left wheel\n      myMotor1->setSpeed(150);\n      myMotor2->setSpeed(150);}\n\n    else if ((y<=1023&&y>=1000) && (x<400&&x>=0)){//reverse right\n      myMotor1->run(BACKWARD);//right wheel\n      myMotor2->run(BACKWARD);//left wheel\n      myMotor1->setSpeed(75);\n      myMotor2->setSpeed(150);}\n\n    else if ((y>=0&&y<=100) && (x<450&&x>=0)){//reverse left\n      myMotor1->run(BACKWARD);//right wheel\n      myMotor2->run(BACKWARD);//left wheel\n      myMotor1->setSpeed(75);\n      myMotor2->setSpeed(150);}\n\n    else if ((y<530&&y>520) && (x<600&&x>500)){//stationary\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(0);//right wheel needs to be very slow\n      myMotor2->setSpeed(0);}// left wheel needs to be faster\n\n  }\n\n}\n"
        },
        {
          "heading": "Object Retrieval",
          "body": "This part was very similar to the last part; simply navigate through the obstacle course again. However, for this part, we were required to pick up an object (of our choice and making) and bring it back to the origin. Our team used a servo motor to mount a popsicle stick, which could be raised and lowered using a button. Our object was a zip tie attached to a binder clipper, which could be picked up with the popsicle stick",
          "images": [],
          "video": "X8nKb4q2Zhk",
          "filename": "retrieval-transmitter.ino",
          "code": "#include <Wire.h>\n#include <Adafruit_MotorShield.h>\n#include \"utility/Adafruit_MS_PWMServoDriver.h\"\n#define x_axis A1\n#define y_axis A0\n#define button 2\n#include <SPI.h>\n#include <nRF24L01.h>\n#include <RF24.h>\n#define CE_PIN 9\n#define CSN_PIN 8\nint control;\n\nRF24 radio(CE_PIN, CSN_PIN);\nconst byte address[6] = \"DM330\";\n\nvoid setup() {\n  pinMode(button, INPUT);\n  Serial.begin(9600);\n  radio.begin();\n\n  //set the address\n  radio.openWritingPipe(address);\n  //Set module as receiver\n  radio.stopListening();\n\n}\n\nvoid loop() {\n\n  int x=analogRead(x_axis);\n  int y=analogRead(y_axis);\n  int b = digitalRead(button);\n  //Serial.println(b);\n\n  if (x > 950){\n    control = 1;\n  }\n  else if(x < 150){\n    control = 2;\n  }\n  else if(y > 950){\n    control = 3;\n  }\n  else if(y < 150){\n    control = 4;\n  }\n  else if(b == HIGH){\n    control = 5;\n    delay(250);\n  }\n  else control = 0;\n  radio.write(&control, sizeof(control));\n  Serial.println(control);\n}\n"
        },
        {
          "heading": "Attempt 1",
          "body": "",
          "images": [],
          "video": "xTLzn0gvDcU",
          "filename": "",
          "code": "",
          "robotTrial": true
        },
        {
          "heading": "Attempt 2",
          "body": "",
          "images": [],
          "video": "Krchd067LKQ",
          "filename": "",
          "code": "",
          "robotTrial": true
        },
        {
          "heading": "Gallery",
          "images": [
            {
              "src": "media/joystick.jpg",
              "alt": "The handheld joystick and radio transmitter."
            },
            {
              "src": "media/robot-overhead.jpg",
              "alt": "The receiver, motor shield, and wiring on the chassis."
            },
            {
              "src": "media/robot-side.jpg",
              "alt": "A side view of the servo arm lifting the zip-tie loop."
            },
            {
              "src": "media/robot-controller.webp",
              "alt": "Front view of the robot with its RF controller and the binder clip retrieval target."
            }
          ],
          "body": "",
          "video": "",
          "filename": "",
          "code": "",
          "robotPhotos": true
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": "04/2026-05/2026",
      "robotRevision": 2
    },
    {
      "id": "vehicle-impact",
      "title": "Vehicle Crash Analysis",
      "category": "Finite Element Analysis (FEA)",
      "tools": "",
      "setting": "Autodesk Inventor, Ansys Explicit Dynamics",
      "summary": "We modeled the first 10 milliseconds of a frontal impact to find where a simplified steel car body would begin to fold.",
      "cover": "media/stress.png",
      "alt": "Equivalent stress across the vehicle shell during impact.",
      "crop": "stress",
      "sections": [
        {
          "heading": "My contribution",
          "body": "I ran the initial ANSYS simulation and helped set the material, impact speed, and gap to the wall. When the first results looked too rigid, I worked with a teammate to check the mesh and contact definitions.",
          "images": [
            {
              "src": "media/shell.png",
              "alt": "The freeform vehicle shell in Autodesk Inventor."
            },
            {
              "src": "media/mesh.png",
              "alt": "The mesh uses smaller elements near the hood."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Why the geometry mattered",
          "body": "Our first solid model moved almost as one piece. We switched to a 7 mm steel shell with window openings and refined the hood mesh to 20 mm. We gave the shell an initial speed of 35 m/s and placed it 10 mm from a rigid wall.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Where the shell folded",
          "body": "Peak von Mises stress reached about 397 MPa. The plastic strain concentrated where the hood meets the windshield opening, reaching 0.355 within the first 5 ms. Constraining the lower bumper edge vertically helped direct the fold upward.",
          "images": [
            {
              "src": "media/stress.png",
              "alt": "Equivalent stress at 10 ms, after the earlier peak."
            },
            {
              "src": "media/strain.png",
              "alt": "Equivalent plastic strain concentrated above the hood."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Reading the displacement plot",
          "body": "The largest displacement, about 0.36 m, occurred near the rear. That value includes the forward travel of the car. The rear was still moving while the front folded against the wall. The short simulation cannot establish the final crush distance or occupant loads.",
          "images": [
            {
              "src": "media/displacement.png",
              "alt": "Total displacement from the starting position after 10 ms."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "",
      "reportLabel": "",
      "status": "10/2026-12/2026",
      "vehicleHeaderUpdated": true
    },
    {
      "id": "fiber-alignment",
      "title": "Fiber Alignment in SLA 3D Printing",
      "category": "Material Science",
      "tools": "",
      "setting": "Autodesk Inventor, SLA 3D Printing, UV Curing",
      "summary": "I modeled and prepared test specimens for a study of how cobalt fiber orientation affects the strength of SLA 3D-printed parts.",
      "cover": "media/electromagnets.png",
      "alt": "The lab’s copper-wound electromagnets for aligning fibers.",
      "crop": "coils",
      "sections": [
        {
          "heading": "Designing a test specimen",
          "body": "I modeled a 1 × 1 × 0.25 in specimen in Autodesk Inventor. Keeping the specimen dimensions consistent made it easier to compare samples with different fiber orientations.",
          "images": [
            {
              "src": "media/sla-specimen.png",
              "alt": "The specimen geometry in Autodesk Inventor."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Controlling the magnetic field",
          "body": "Mixing cobalt fibers into liquid resin leaves them pointing in different directions. The lab’s modified SLA printer uses electromagnets to align the fibers before a UV laser cures each layer.\n\nI used the MicroPython code provided to me to switch the magnetic field between 0° and 90°.",
          "images": [
            {
              "src": "media/printer.png",
              "alt": "The modified SLA printer in the lab."
            },
            {
              "src": "media/coils.png",
              "alt": "Electromagnets used to orient the fibers."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Finishing the samples",
          "body": "After printing, I washed off uncured resin with isopropyl alcohol and cured each specimen under UV light for 90 seconds. This prepared the samples for mechanical testing.",
          "images": [
            {
              "src": "media/ipa-rpi.webp",
              "alt": "Isopropyl alcohol (IPA) for rinsing uncured resin."
            },
            {
              "src": "media/curing.jpg",
              "alt": "The UV curing station."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": "09/2025-12/2025",
      "fiberRevision": 1
    },
    {
      "id": "thermal-interfaces",
      "springPlanAdded": true,
      "title": "BAE Systems Thermal Testing Apparatus",
      "category": "Heat Transfer",
      "tools": "",
      "setting": "Autodesk Inventor, Ansys Mechanical, 3D Printing, CNC Machine",
      "summary": "The GMU capstone team is designing and fabricating a testing apparatus to measure the thermal conductivity of TIM pastes for aerospace applications.",
      "cover": "media/capstone.webp",
      "alt": "CAD drawing of the thermal testing fixture and mounting plate",
      "crop": "contain",
      "sections": [
        {
          "heading": "01 — Problem Statement",
          "body": "BAE Systems needed a replacement for Timtronics TIM-Putty 616, a discontinued thermal interface material (TIM) that transfers heat from aerospace electronics to a heat sink.\n\nQualifying a new paste is costly and time-consuming. BAE Systems asked our six-person George Mason University team to design an apparatus that could quickly measure thermal conductivity and help screen candidates before full qualification.\n\nOur testing scope is limited to thermal conductivity. After handoff, BAE Systems will handle environmental testing, including outgassing and thermal cycling, using its vacuum chamber.",
          "images": [
            {
              "src": "media/bae.png",
              "alt": "BAE Systems"
            },
            {
              "src": "media/gmu-cec.png",
              "alt": "George Mason University College of Engineering and Computing"
            }
          ],
          "video": "",
          "filename": "",
          "code": "",
          "layout": "problem"
        },
        {
          "heading": "02 — Paste Trade Study",
          "body": "We compared commercial thermal putties against BAE Systems’ requirements for replacing TIM-Putty 616. We used manufacturer data to screen candidates, including environmental properties that our apparatus would not measure but required by BAE Systems.",
          "images": [
            {
              "src": "media/Laird.png",
              "alt": "Laird Tputty SF560"
            },
            {
              "src": "media/LiPOLY.png",
              "alt": "LiPOLY N-putty5"
            }
          ],
          "video": "",
          "filename": "",
          "code": "",
          "layout": "study",
          "requirements": "Property|Minimum requirement\nComposition|Silicone-free\nThermal conductivity|> 2.4 W/m·K\nTemperature range|−40 to +150 °C\nOutgassing|Total mass loss (TML) ≤ 1.0% and collected volatile condensable material (CVCM) ≤ 0.1%\nAdhesion and reworkability|Naturally tacky, removable, non-curing and free of permanent bonds\nViscosity|Thixotropic and highly conformable to minimize bleed-out\nDurability|Maintain heat transfer through thermal cycling, vibration and aging without drying, hardening or breaking down\nDevice conditions|1.44–2.56 in² lid area and 5–25 W power dissipation",
          "comparison": "Property|Laird SF560|LiPOLY N-putty5\nThermal conductivity|5.6 W/m·K|9.0 W/m·K\nTest method|Hot Disk|ASTM D5470\nSilicone-free|Yes|Yes\nTemperature range|−40 to 150 °C|−60 to 150 °C\nTML (ASTM E595)|0.03%|≤ 1.0%\nCVCM (ASTM E595)|0.01%|≤ 0.10%\nDensity|3.4 g/cm³|3.3 g/cm³\nBond line thickness|0.150 mm minimum|0.100–1.500 mm\nShelf life|6 months|60 months\nColor|White-gray|Gray"
        },
        {
          "heading": "03 — Concept Development",
          "body": "BAE Systems supplied the initial design for Prototype A. A 20 W heater warms an aluminum hot block. Heat flows through a thin layer of putty into a Copper/Kovar cold block and then into the mounting adapter, which serves as the heat sink.\n\nThe support blocks help set the gap between the hot and cold blocks. Controlling that gap matters because a thicker layer of the same paste increases thermal resistance.",
          "images": [
            {
              "src": "media/bae-schematic.webp",
              "alt": "Figure 1. BAE Systems’ original Prototype A schematic and component key."
            }
          ],
          "video": "",
          "filename": "",
          "code": "",
          "layout": "concept",
          "bom": "Item|Date purchased|Cost\nLiPOLY N-putty5 Paste Syringe|10/27/2026|$189.58\nLaird Tputty SF560 Paste Syringe|11/6/2026|$81.41\nBambu Lab PLA 3D Printer Filament|11/6/2026|$27.22",
          "parameters": "Parameter|Prototype A\nHeat input|20 W\nTIM bond line thickness|0.008 ± 0.001 in\nSupport block height|0.390 ± 0.001 in\n#2-56 nominal torque|26.7 oz·in\n#4-40 nominal torque|3.5 lb·in\nTIM coverage|100% of contact area"
        },
        {
          "heading": "04 — CAD Design",
          "body": "Our team modeled the thermal testing apparatus in Autodesk Inventor. The views below show how the fixture sits on the mounting plate and how the fasteners are arranged around the central assembly.",
          "images": [
            {
              "src": "media/capstone.webp",
              "alt": "Figure 2. CAD drawing of the test fixture and mounting plate, including orthographic and isometric views."
            }
          ],
          "video": "",
          "code": "",
          "filename": ""
        },
        {
          "heading": "05 — Next Steps",
          "layout": "spring-plan",
          "body": "Select materials and identify suppliers\nWe’ll finalize the materials for each component, confirm availability with suppliers, and gather the thermal properties needed for the ANSYS model.\n\nCheck the heat flow in ANSYS\nWe’ll estimate how much heat passes through the TIM and how much bypasses it through the supports and fasteners. If too much heat bypasses the sample, we’ll revise the design and rerun the simulation.\n\nPurchase materials\nWe’ll place orders once the simulation shows that most of the heat flows through the TIM and that we’ve minimized heat loss through the surrounding structure.\n\nFabricate and assemble the apparatus\nWe’ll machine the components, assemble the fixture, and verify the gap between the hot and cold blocks before testing.\n\nTest both pastes and record results\nWe’ll test Laird Tputty SF560 and LiPOLY N-putty5 under the same conditions, record the temperature readings and heat input, and compare the measured thermal conductivities with the manufacturers’ reported values.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "",
      "reportLabel": "",
      "status": "08/2026-Present",
      "hideDetailCover": true
    },
    {
      "id": "cart-control",
      "featuredCategory": "Control Systems",
      "title": "Heavy-Load Cart Control",
      "category": "Control Systems",
      "tools": "",
      "setting": "Autodesk Inventor, MATLAB, Simulink",
      "summary": "We designed a power-assisted cart that responds to a push or pull at the handle. We simulated how smoothly it could reach a walking speed of 2.5 mph.",
      "cover": "media/cart.png",
      "alt": "Dimensioned engineering drawing of the proposed cart.",
      "crop": "drawing",
      "sections": [
        {
          "heading": "01 — Problem Statement",
          "body": "Pushing a loaded storage cart across carpet takes sustained effort. In a narrow aisle, the operator also needs to control how quickly the cart starts and stops.\n\nOur goal was to reduce the effort of moving a heavy load while keeping the operator in control. The motors needed to assist in the direction of the push or pull and bring the cart up to walking speed without a sudden surge.",
          "images": [],
          "formatted": true,
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "02 — Proposed Solution",
          "body": "We proposed a force sensor in the handle to detect a push or pull. A controller would use that signal to command two geared brushless DC motors. Wheel encoders would feed speed and direction back to the controller so it could adjust motor output as the cart moved.\n\nWe also included a separate brake control near the handle so the operator could interrupt the assistance.",
          "images": [
            {
              "src": "media/cart-sketch.jpg",
              "alt": "Our starting concept for the handle, drive, and feedback hardware."
            }
          ],
          "formatted": true,
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "03 — Modeling Assumptions",
          "body": "We simplified the cart to study how motor torque affects its forward speed.\n- **Motion.** The cart travels in a straight line on level ground. The model excludes steering, slopes and vertical motion.\n- **Mass.** The frame, electronics and payload move together as one constant mass.\n- **Motors.** Two ideal motors receive the same command and contribute equal driving forces.\n- **Resistance.** One viscous damping term represents rolling resistance, wheel–ground friction and drivetrain losses. The resistive force increases in proportion to speed.\n- **Braking.** The model treats braking as an external force opposing motion. The walking-speed simulation assumes no braking or other external disturbance.",
          "images": [],
          "formatted": true,
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "04 — Mathematical Model",
          "body": "We applied Newton’s second law along the direction of travel. The two motors and the operator supply the driving force, while resistance opposes motion. With the brake released, the force balance is\n**m dv/dt + b v = (2N/r) τₘ(t) + Fᵤ(t)**\nHere, **m** is total mass, **v** is cart velocity and **b** is the damping coefficient. Each motor supplies torque **τₘ** through a gear ratio **N** to a wheel of radius **r**. The factor of two accounts for both motors. **Fᵤ** is the operator’s push or pull.\nWe used velocity in meters per second as the feedback signal. The model let us study how quickly the cart responded when the requested speed changed.",
          "images": [
            {
              "src": "media/cart-derivation.jpg",
              "alt": "Handwritten cart force balance and free-body diagram",
              "hideCaption": true
            }
          ],
          "formatted": true,
          "video": "",
          "filename": "",
          "code": "",
          "cartMath": true
        },
        {
          "heading": "05 — Cart Design and Materials",
          "body": "We modeled the frame in Autodesk Inventor with 22 × 36 in shelves and a handle just over 48 in above the base. These dimensions describe the proposed frame. The simulation used metric units and represented the cart through its mass and resistance.\n\nThe preliminary materials estimate totaled **$3,243.86**. It included four motors and four motor controllers, while our simplified model used two motors. The aluminum prices were estimates because we could not source the exact dimensions.",
          "images": [
            {
              "src": "media/cart.png",
              "alt": "Frame dimensions and isometric view."
            }
          ],
          "formatted": true,
          "video": "",
          "filename": "",
          "code": "",
          "bom": "Component|Quantity|Unit cost\n18–56 V BLDC motor controller|4|$196.98\n48 V, 100 W BLDC motor|4|$178.58\n5 V rotary encoder|2|$117.00\n48 V, 20 Ah battery|1|$179.89\nESP32 board|1|$8.99\nPoly-tread cast iron drive wheel|4|$143.20\nThin aluminum plate (estimate)|2|$145.78\nThick aluminum plate (estimate)|1|$286.42\nAluminum frame (estimate)|4|$41.99\nTotal|23|$3,243.86"
        },
        {
          "heading": "06 — Controller Design and Tuning",
          "body": "Our preliminary diagram showed how the handle, wheel encoders and emergency stop would interact. In Simulink, we isolated the speed-control loop and used a step input to represent a request for walking speed.\n\nWe first tuned the proportional gain to limit overshoot. The cart still settled below the requested speed, leaving a steady-state error. We added integral action to accumulate that error and adjust the motor command until the speed reached the reference. For the final PI controller, we set the **proportional gain Kp = 0.70** and the **integral gain Ki = 0.35**.",
          "images": [
            {
              "src": "media/blocks.jpg",
              "alt": "Preliminary control concept with encoder feedback and an emergency stop."
            },
            {
              "src": "media/simulink.jpg",
              "alt": "Final Simulink model with proportional and integral paths and speed feedback."
            }
          ],
          "formatted": true,
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "07 — Simulation Results",
          "body": "We exported the Simulink response to MATLAB and analyzed a 10-second run. The simulated cart reached **2.5 mph (1.12 m/s)** without exceeding the requested speed.\n- **Rise time:** 0.6408 s\n- **Settling time:** 1.1180 s\n- **Overshoot:** 0%\n- **Final speed:** 1.1176 m/s\nUsing the change in speed over the settling time, we estimated an average acceleration of about **1.0 m/s²**. For the report’s estimated 250 lb cart and electronics (113.4 kg), that corresponds to roughly **113 N of net force** on the cart.\nThe simulation covered straight-line motion on level ground. Testing a physical cart would show how payload changes, carpet and braking affect the response and how much force the operator actually feels at the handle.",
          "images": [
            {
              "src": "media/speed.jpg",
              "alt": "Simulated cart speed over ten seconds."
            },
            {
              "src": "media/response.jpg",
              "alt": "Rise time, settling time, and overshoot from MATLAB."
            }
          ],
          "formatted": true,
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "",
      "reportLabel": "",
      "status": "10/2026-12/2026",
      "cartRevision": 2
    },
    {
      "id": "radar-tracking",
      "title": "Arduino Radar & Object Tracking",
      "category": "Mechatronics",
      "tools": "",
      "setting": "Arduino, Ultrasonic Sensors, Servo Motor",
      "summary": "For my mechatronics midterm project, I built and coded an Arduino scanner that uses a servo-mounted ultrasonic sensor to warn of nearby obstacles, recognize its surroundings, and point toward a detected object.",
      "cover": "media/radar.jpg",
      "alt": "Breadboard, Arduino, and ultrasonic sensor on a servo mount.",
      "crop": "photo",
      "sections": [
        {
          "heading": "Proximity Warning",
          "body": "I programmed an RGB LED and a buzzer to signal how close an obstacle was. At 17 inches or more, the LED glowed green. At 10 to 16 inches, it turned yellow and the buzzer pulsed slowly. Below 10 inches, the LED turned red and the buzzer pulsed faster.",
          "images": [],
          "video": "Op22YCyyKvQ",
          "filename": "proximity.ino",
          "code": "// sources: in class assigments and Prof Berg's slide shows\n#define redled 2  // ledppin\n#define greenled 3\n#define blueled 4\n#define TRIGGER_PIN 9                                //pin for sensor\n#define ECHO_PIN 10                                  //pin for sensor\n#define buzz 11                                      //buzzer pin\n#include <NewPing.h>                                 // sensor library\n#define MAX_DISTANCE 157                             // in inches\nNewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE);  // sonar with the following parameters\n\nvoid setup() {\n  Serial.begin(9600);       // for serial miniro\n  pinMode(redled, OUTPUT);  // leds are ouput\n  pinMode(greenled, OUTPUT);\n  pinMode(blueled, OUTPUT);\n  pinMode(buzz, OUTPUT);  //buzzer is uutput\n\n}\n\nvoid loop() {\n\n  int distance = sonar.ping_in();   // store mt reading in varable called distacne\n  Serial.print(\"The distance is \");  // prints out what the distnace is\n  Serial.print(distance);\n  Serial.println(\" in\");\n  delay(400);// alil delay so it dont print too fast\n\n  if (distance >= 17 && distance < 157) {  // the safe zone\n\n    analogWrite(greenled, 255);// turn n green led only\n    analogWrite(redled, 0);\n    analogWrite(blueled, 0);\n    digitalWrite(buzz, LOW);// dont rlly need this but for formality; no buzzer in safe distnace\n    Serial.print(\"Safe zone   \");\n\n  }\n\n  else if (distance >= 10 && distance < 17) {// warning zone\n\n    analogWrite(greenled, 100);// this combo makes yelllowish color\n    analogWrite(redled, 255);\n    analogWrite(blueled, 0);\n    digitalWrite(buzz, HIGH);// this attempts to simulate beeping on and off\n    delay(150);// control the speed of beeping with delay\n    digitalWrite(buzz, LOW);\n    delay(150);\n    Serial.print(\"Warning, a lil close   \");\n\n  } else if (distance >= 0 && distance < 10) {//danger zone\n\n    analogWrite(greenled, 0);\n    analogWrite(redled, 255);// full red\n    analogWrite(blueled, 0);\n    digitalWrite(buzz, HIGH);\n    delay(50);// even faster beeping with delay\n    digitalWrite(buzz, LOW);\n    delay(50);\n    Serial.print(\"STOP DANGER   \");\n  }\n}\n"
        },
        {
          "heading": "Situational Awareness",
          "body": "I used a 3D-printed bracket to mount the sensor on a servo motor. The Arduino recorded distances at 0°, 90°, and 180° and classified each direction as open or blocked using a 30 cm threshold.\n\nWith both sides blocked, the forward reading distinguished a corridor from a dead end. I displayed the result in the Arduino Serial Monitor.",
          "images": [],
          "video": "15kZuafzmAg",
          "filename": "surroundings.ino",
          "code": "//In class assignments and Prof Berg’s slideshows\n\n#define TRIGGER_PIN 9  // pin for sensor\n#define ECHO_PIN 10    // pin for sensor\n#include <Servo.h>\n#include <NewPing.h>      // sensor library\n#define MAX_DISTANCE 300\n\nNewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE);  // sonar with the following parameters\nServo myservo;  // create servo object to control a servo\n\nvoid setup() {\n  myservo.attach(5);   // attaches the servo on pin 5 to the servo object\n  Serial.begin(9600);  // for serial monitor\n}\n\nvoid loop() {\n  int distance_0 = 0;// initialize the distance at 0 first\n  int distance_90 = 0;\n  int distance_180 = 0;\n\n  for (int i = 0; i <= 180; i = i + 90) { // this is our first scan thru from 0-180\n    myservo.write(i); // this tells the servo to go to this position \"i\"\n    delay(220);\n    int target = sonar.ping_cm();// this is where we store our distnace from the sensor\n    if (target == 0) target = 300;   //this ensures that its actually detecting no object\n\n    if (i == 0) distance_0 = target;\n    else if (i == 90) distance_90 = target;\n    else if (i == 180) distance_180 = target;\n  }\n\n  bool open_0   = (distance_0 > 30);   // this is saying i am open (no object) if my distance stored at that angle is greater than 30cm\n  bool open_90  = (distance_90 > 30);\n  bool open_180 = (distance_180 > 30);\n\n  if (open_0 && open_90 && open_180) {\n    Serial.println(\"open space\");\n  }\n  else if (!open_0 && !open_90 && !open_180) {\n    Serial.println(\"Dead end\");\n  }\n  else if (!open_0 && open_90 && !open_180) {\n    Serial.println(\"corridor\");\n  }\n  else if (open_0 && !open_90 && open_180) {\n    Serial.println(\"wall ahead\");\n  }\n  else if (open_0 && !open_90 && !open_180) {\n    Serial.println(\"left corner\");\n  }\n  else if (!open_0 && !open_90 && open_180) {\n    Serial.println(\"right corner\");\n  }\n  else if(!open_180&& open_90&&open_0) {\n    Serial.println(\"left wall\");\n  }\n  else if(open_180&& open_90&&!open_0){\n    Serial.println(\"right wall\");\n  }\n\n  for (int i = 180; i >= 0; i = i - 90) {// second run thru\n    myservo.write(i);\n    delay(220);\n  }\n}\n"
        },
        {
          "heading": "Object Detector",
          "body": "Pressing a button started a 180° sweep in 20° increments. The Arduino stored the first angle where it detected an object less than 30 cm away. After completing the sweep, the servo returned to that angle and paused. The RGB LED changed from red to green to indicate that the sensor was pointing at the object.",
          "images": [],
          "video": "MgduP-ds7ds",
          "filename": "object-search.ino",
          "code": "#include <Servo.h>\n// sources: In class assignments and Prof Berg’s slideshows\n#define butt 12\n#define redled 2  // ledppin\n#define greenled 3\n#define blueled 4\n#define TRIGGER_PIN 9                                //pin for sensor\n#define ECHO_PIN 10                                  //pin for sensor\n#define buzz 11                                      //buzzer pin\n#include <NewPing.h>                                 // sensor library\n#define MAX_DISTANCE 157                             // in inches\nNewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE);  // sonar with the following parameters\nServo myservo; // create servo object to control a servo\n\nvoid setup() {\n  pinMode(butt, INPUT_PULLUP);\n  pinMode(redled, OUTPUT);  // leds are ouput\n  pinMode(greenled, OUTPUT);\n  pinMode(blueled, OUTPUT);\n  myservo.attach(5);  // attaches the servo on pin 5 to the servo object\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int butt_read = digitalRead(butt);\n  bool found = false;\n  int angle;// to store out position\n\n  if (butt_read == LOW) {// if button is pressed\n\n    for (int i = 0; i <= 180; i = i + 20) {  // this is our first scan thru from 0-180\n      myservo.write(i);                      // this tells the servo to go to this position \"i\"\n      delay(220);\n      int target = sonar.ping_cm();  // this is where we store our distnace from the sensor\n\n      if (target == 0) target = 300;  //this ensures that its actually detecting no object\n      if (target < 30) {\n        if (!found) {// if we have nnot found an object\n          found = true;\n          angle = i;}}// this is where our angle is\n\n      else {  //tracking mode\n        digitalWrite(greenled, LOW);\n        digitalWrite(redled, HIGH);\n      }\n    }\n    if (found) {\n      digitalWrite(greenled, HIGH);\n      digitalWrite(redled, LOW);\n      myservo.write(angle);// keep my servo at this position if found\n      delay(500);\n      while (true);}\n\n    for (int i = 180; i >= 0; i = i - 20) {  // second run thru\n      myservo.write(i);\n      delay(220);\n      int target = sonar.ping_cm();   // this is where we store our distnace from the sensor\n      if (target == 0) target = 300;  //this ensures that its actually detecting no object\n      if (target < 30) {\n        if (!found) {\n          found = true;\n          angle = i;\n\n      } else {\n        digitalWrite(greenled, LOW);\n        digitalWrite(redled, HIGH);\n      }\n    }\n    if (found) {\n      digitalWrite(greenled, HIGH);\n      digitalWrite(redled, LOW);\n      myservo.write(angle);\n      delay(500);\n      while (true);\n\n    }\n  }\n\n}\n//button=0;\n}\n"
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": "01/2026-03/2026",
      "radarRevision": 2
    },
    {
      "id": "foam-recycling",
      "title": "Mechanical Recycling of PU Foam",
      "category": "Material Science",
      "tools": "",
      "setting": "Filament extrusion, 3D printing, compression testing, Excel",
      "summary": "We studied how recycled polyurethane foam from discarded mattresses could be used in footwear. We tested midsole materials for cushioning and outsole materials for wear resistance and traction on ice.",
      "cover": "media/foam-fig1.png",
      "alt": "Figure 1. From recycled polyurethane to compression-molded midsole specimens and 3D-printed outsole specimens.",
      "crop": "contain",
      "sections": [
        {
          "heading": "01 — Problem Statement",
          "body": "Polyurethane (PU) mattress foam has a crosslinked structure that prevents it from melting and flowing into a new mold. That makes it difficult to reuse discarded foam in new products.\nOur challenge was to determine how much recycled PU we could incorporate into each layer of a shoe while preserving its function. The midsole needs to cushion each step and recover its shape. The outsole needs to resist abrasion and grip the ground.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true
        },
        {
          "heading": "02 — Proposed Solution",
          "body": "We blended recycled PU with thermoplastic polyurethane (TPU), which softens when heated and holds the recycled material together. We compression-molded unreinforced blends for the midsole and 3D-printed fiber-reinforced composites for the outsole.\nWe describe each blend by the weight ratio of **TPU to recycled PU**. For example, a 70:30 blend contains 70% TPU and 30% recycled PU in the polymer mixture, excluding any reinforcing fibers.",
          "images": [],
          "formatted": true,
          "code": "",
          "filename": "",
          "video": ""
        },
        {
          "heading": "03 — Midsole Fabrication and Testing",
          "body": "We cut discarded mattress foam into blocks, used a catalyst treatment to help reprocess the foam, then hot-pressed it and cut it into small pieces. We mixed those pieces with TPU pellets and compression-molded samples containing **15%, 30% or 50% recycled PU**, without added fibers.\nWe loaded and unloaded each sample at 1.3 mm/min using ASTM D3574 Test C. The area under the loading curve measures absorbed energy per unit volume. The area between the loading and unloading curves represents energy the material dissipates instead of returning.",
          "images": [
            {
              "src": "media/foam-fig2.png",
              "alt": "Figure 2. The shaded loop shows energy lost during one compression cycle."
            },
            {
              "src": "media/foam-fig3.png",
              "alt": "Figure 3. Energy absorbed and dissipated per unit volume for the three midsole blends."
            }
          ],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true
        },
        {
          "heading": "04 — Cushioning and Rebound",
          "body": "The **70:30 blend** dissipated nearly as much energy per unit volume as the 85:15 blend while doubling the share of recycled PU. Raising that share to 50% produced the highest damping ratio, but the material absorbed much less energy overall.\nThat distinction matters for footwear. The damping ratio tells us what fraction of the absorbed energy the material dissipates. The 50:50 blend dissipated 53.4% of the energy it absorbed, yet it dissipated less than half as much energy per unit volume as the 70:30 blend.",
          "images": [
            {
              "src": "media/foam-fig5.png",
              "alt": "Figure 5. Energy return versus damping for the three blends and published ranges for other footwear foams."
            }
          ],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true,
          "resultsTable": "TPU : PU|Damping ratio|Residual strain|Absorbed (MJ/m³)|Dissipated (MJ/m³)\n85:15|0.449|1.29%|1.289|0.580\n70:30|0.522|2.65%|1.087|0.568\n50:50|0.534|2.47%|0.524|0.279",
          "note": "Mean values from Table 2. We tested five 85:15 specimens and three each for 70:30 and 50:50. The measurements describe one loading and unloading cycle."
        },
        {
          "heading": "05 — Outsole Fabrication",
          "body": "For the ground-contact layer, we started with recycled PU pellets supplied with or without a wax additive. We compared 85:15 and 70:30 polymer blends. Chopped carbon fiber and Zylon fiber made up **16% of the finished composite by weight**, leaving 84% for the polymer mixture.\nWe repeatedly extruded the mixture to distribute the fibers through the filament. Using fused filament fabrication, we printed solid cylindrical plugs and cut them into 7 mm thick discs for testing.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true,
          "parameters": "Process parameter|Setting\nSingle-screw extrusion|210 °C at 50 rpm\nFiber reinforcement|7.5 wt% carbon fiber and 8.5 wt% Zylon\nPrinter|LulzBot TAZ 6 Pro\nNozzle diameter|1.0 mm\nNozzle and bed temperatures|238 °C and 60 °C\nLayer height|0.2 mm\nPrint speed|8 mm/s\nInfill|100%\nPrinted plug|17 mm diameter × 30 mm height"
        },
        {
          "heading": "06 — Wear and Traction on Ice",
          "body": "We measured wear with a rotating drum abrasion test (ISO 4649). An abrasion resistance index of 100% means the material performed like the reference rubber. We also measured the force needed to start sliding each specimen on ice. A higher static friction coefficient means greater resistance to slipping in this test.\nThe **85:15 formulation without wax** had the highest abrasion resistance and static friction of the formulations tested. Increasing recycled PU from 15% to 30% without wax reduced the abrasion index by about **44%** and static friction by about **18%**. Adding wax to the 85:15 blend also reduced both measures.\nScanning electron microscopy showed where the polymer wore away. Abrasion exposed fibers and left gaps where fibers had separated from the matrix or pulled out.",
          "images": [
            {
              "src": "media/foam-fig4.png",
              "alt": "Figure 4. The abraded surface (a) shows exposed fibers and voids. The unabraded surface (b) is smoother."
            }
          ],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true,
          "resultsTable": "TPU : PU|Wax additive|Abrasion index|Static friction on ice\n85:15|No|101.6 ± 5.4%|0.34\n85:15|Yes|82.2 ± 10.5%|0.29\n70:30|No|56.9 ± 1.8%|0.28\n70:30|Yes|48.9%*|Not reported",
          "note": "Tables 3 and 4. Abrasion values show mean ± standard deviation. *Print failures limited the wax-modified 70:30 blend to one abrasion specimen. Each reported friction value averages five trials."
        },
        {
          "heading": "07 — Conclusions and Limitations",
          "body": "The results point to a two-material shoe design. The **70:30 midsole blend** balanced recycled content and energy dissipation, while the **85:15 outsole blend without wax** provided the best combination of wear resistance and traction in our tests.\nWe tested material specimens. The next step is to evaluate complete soles with tread under repeated walking loads, measure comfort and long-term wear, and test traction on more surfaces. A life-cycle assessment and cost study would be needed to quantify the environmental and economic benefits.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true
        },
        {
          "heading": "08 — Publication",
          "body": "**Valorization of Mattress Waste into Thermoplastic Polyurethane (TPU)-Based Composites for Footwear Midsoles and Outsoles**\nDavid C. Lancaster, Denis Maxwell V. Makarov, Alexia Joachim, Ethan Rouhani, Rahmah Naeem, **Thanaphat Ronnachatchai**, Kunal M. Gide and Z. Shaghayegh Bagheri\nMacromolecular Materials and Engineering, 311(7), e70297. First published July 23, 2026. Funded by the Mattress Recycling Council, California LLC.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true,
          "publication": true
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": "09/2025-01/2026",
      "foamRevision": 2
    },
    {
      "id": "truss-analysis",
      "title": "2D Truss Analysis",
      "category": "Finite Element Analysis (FEA)",
      "tools": "",
      "setting": "MATLAB, Direct Stiffnes Method",
      "summary": "I solved a three-member truss by hand using the direct stiffness method, then wrote a MATLAB program to verify the joint displacement, axial forces and stresses.",
      "cover": "media/truss.jpg",
      "alt": "Three pin-jointed members meeting at a loaded node.",
      "crop": "contain",
      "sections": [
        {
          "heading": "01 — Problem Statement",
          "body": "A **17,000 lbf** force acts at **30° above the horizontal** at node 1, where three pin-connected members meet. I needed to determine how far the joint moved in each direction and how much axial force and stress each member carried.\n- **Geometry.** Members 1 and 2 are each 15 ft long, oriented at 135° and 45° from the positive x-axis. Member 3 runs horizontally to the right for 10.61 ft.\n- **Material and section.** Each member has a cross-sectional area of 4 in² and a Young’s modulus of 15 million psi.\n- **Supports.** Nodes 2, 3 and 4 are restrained in both directions. Only node 1 can move horizontally and vertically.\nI assumed small displacements, linear elastic behavior and pin joints that transmit axial forces without bending moments.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true
        },
        {
          "heading": "02 — Hand Calculations",
          "body": "I resolved the inclined load into **14,722 lbf to the right** and **8,500 lbf upward**. For each member, I calculated its axial stiffness, AE/L, and used its angle to express that stiffness in the global x and y directions.\nWith four nodes and two displacement components per node, I assembled an **8 × 8 stiffness matrix**. The three supports fixed six components at zero, leaving two equations for the displacement of node 1.\nI projected the joint displacement along each member to calculate axial strain. Multiplying strain by Young’s modulus gave me stress, and multiplying stress by area gave me axial force.",
          "images": [
            {
              "src": "media/calculations.jpg",
              "alt": "1. Resolving the applied load and forming the element stiffness matrices."
            },
            {
              "src": "media/matrix.jpg",
              "alt": "2. Assembling the global matrix and solving for the two free displacements."
            },
            {
              "src": "media/hand-check.jpg",
              "alt": "3. Calculating member stresses and checking force balance at node 1."
            }
          ],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true,
          "handwork": true
        },
        {
          "heading": "03 — MATLAB Verification",
          "body": "I wrote a MATLAB script to repeat the calculation using the member lengths, angles and node connections. A loop assembled the global matrix, and the script solved the reduced system for the two unknown displacements.\nI compared the results with my handwritten solution, then checked equilibrium independently by summing the member forces and applied load at node 1. The residual force was effectively zero in both directions.",
          "images": [],
          "video": "",
          "filename": "truss-analysis.m",
          "code": "%% Given\nE=15*10^6;% psi\nA= 4;%in^2\nF=17000;%lbf\nL1=15;%feet\nL2=15;%feet\nL3=L1*cosd(45); %feet\ntheta_f=30;%degrees\n%% Preprocessing\n% created our element matrix: [element#,start_node, end_node]\nelements= [1 1 2;\n      2 1 3;\n      3 1 4];\n\nnum_nodes=4; %assign number of nodes for ease\n\nnum_elements=size(elements,1);%size(which_array, 1=row & 2=column)\n\nL=[L1*12, L2*12, L3*12];% length (in inches) matrix for ease of access\n\ntheta=[135, 45, 0];%angle of each of our element in order\n\n%% Assemble Global Stiffness Matrix for each Element\n\n%create a cell array to store our stiffness matrix for each element\n%the size is num_elements(3) by 1\nk_global_all=cell(num_elements,1);\n\nfor e=1:num_elements\n\n  s_node=elements(e,2); %starting node\n  e_node=elements(e,3);\n  k_x=((A*E)/L(e))*[cosd(theta(e))^2 cosd(theta(e))*sind(theta(e)) -cosd(theta(e))^2 -cosd(theta(e))*sind(theta(e));\n     cosd(theta(e))*sind(theta(e)) sind(theta(e))^2 -cosd(theta(e))*sind(theta(e)) -sind(theta(e))^2;\n     -cosd(theta(e))^2 -cosd(theta(e))*sind(theta(e)) cosd(theta(e))^2 cosd(theta(e))*sind(theta(e));\n     -cosd(theta(e))*sind(theta(e)) -sind(theta(e))^2 cosd(theta(e))*sind(theta(e)) sind(theta(e))^2];\n  k_global_all{e}=k_x; %assigns this stiffness matrix to that slot\n  fprintf('Global stiffness matrix for element %d, from node %d to node %d: \\n',e,s_node,e_node);\n  disp(k_global_all{e});\nend\n\n%% Assemble Master Stiffness Matrix for Entire Structure\n\n%coordinate matrix for each element (the row) corresponding with their position on the\n%master matrix\ncoordinates=[1 2 3 4;\n        1 2 5 6;\n        1 2 7 8];\n\nK_global=zeros(8,8);%create our empty master matrix to populate\n\nfor e=1:num_elements\n   nsx =coordinates(e,1); %starting node at x dof\n   nsy=coordinates(e,2);\n   nex=coordinates(e,3); %ending node at x dof\n   ney=coordinates(e,4);\n   k_mat=k_global_all{e}; %extract my stiffness matrix for that element\n\n  K_global(nsx,nsx)= K_global(nsx,nsx)+k_mat(1,1);\n  K_global(nsx, nsy) = K_global(nsx, nsy) + k_mat(1,2);\n  K_global(nsx, nex) = K_global(nsx, nex) + k_mat(1,3);\n  K_global(nsx, ney) = K_global(nsx, ney) + k_mat(1,4);\n\n  K_global(nsy,nsx)= K_global(nsy,nsx)+k_mat(2,1);\n  K_global(nsy, nsy) = K_global(nsy, nsy) + k_mat(2,2);\n  K_global(nsy, nex) = K_global(nsy, nex) + k_mat(2,3);\n\n  K_global(nsy, ney) = K_global(nsy, ney) + k_mat(2,4);\n\n  K_global(nex,nsx)= K_global(nex,nsx)+k_mat(3,1);\n  K_global(nex, nsy) = K_global(nex, nsy) + k_mat(3,2);\n  K_global(nex, nex) = K_global(nex, nex) + k_mat(3,3);\n  K_global(nex, ney) = K_global(nex, ney) + k_mat(3,4);\n\n  K_global(ney,nsx)= K_global(ney,nsx)+k_mat(4,1);\n  K_global(ney, nsy) = K_global(ney, nsy) + k_mat(4,2);\n  K_global(ney, nex) = K_global(ney, nex) + k_mat(4,3);\n  K_global(ney, ney) = K_global(ney, ney) + k_mat(4,4);\nend\n\nfprintf('The Master Stiffness Matrix for whole structure:\\n')\ndisp(K_global)\n\n%% Boundary Conditions\nF_external=zeros(8,1);%create empty load matrix\nF_external(1)=F*cosd(theta_f);% load at index 1 (F1x)\nF_external(2)=F*sind(theta_f);% load at index 2 (F2x)\n\n%Nodes 2 3 4 are fixed, Node 1 is free\n\nfixed_nodes= [2 3 4];\nfixed_dofs=sort([2*fixed_nodes-1, 2*fixed_nodes]);\n%this formula in the bracket allows us to point to the indices in the\n%vector corresponding to the x and y DOF of that node\n\nall_dofs = linspace(1,8,8);\nfree_dofs = setdiff(all_dofs, fixed_dofs);\n%free_dofs will point to these indices in the array that are free\n%in this case its index 1 and 2 which corresponds to d1x and d1y\n\n%% Solve the System\n\n%create empty array of displacement vector\nu=zeros(8,1);\n\nu(free_dofs) = K_global(free_dofs, free_dofs) \\ F_external(free_dofs);\n%we tell matlab to only look at these index as the others are removed from matrix\n%multiplication\n\nfprintf('The displacement at node 1 are d1x=%d in and d1y=%d in', u(1),u(2));\n\n%% Stresses in Each Element\n\n%create a place to store our stresses\nstress_box=zeros(num_elements,1);\n\nfor e=1:num_elements\n   nsx =coordinates(e,1);%starting node at x dof\n   nsy=coordinates(e,2);\n   nex=coordinates(e,3);%ending node at x dof\n   ney=coordinates(e,4);\n   stress=E/L(e)*[-cosd(theta(e)) -sind(theta(e)) cosd(theta(e)) sind(theta(e))]*u([nsx, nsy, nex,ney]);\n   stress_box(e)=stress;%store finished loop in each index in our stress vector\n\n  fprintf('the stress in element %d is %d psi\\n',e,stress )\nend\n\n%% Verification\n\n%% At node 1, the sum of the forces in the x and y direction should be 0:\n%x direction\n%Fpx+F3+F2x+F1x\n\nx_sum=F_external(1)+stress_box(3)*A+stress_box(2)*A*cosd(45)+stress_box(1)*A*cosd(135)\n\n%y direction\n%%Fpy+F2y+F1y\n\ny_sum=F_external(2)+stress_box(2)*A*sind(45)+stress_box(1)*A*sind(135)\n\n%these values are essentially 0\n",
          "formatted": true
        },
        {
          "heading": "04 — Results",
          "body": "Node 1 moved **0.0183 in to the right** and **0.0255 in upward**. The resultant displacement was **0.0314 in at 54.3°**, even though the load acted at 30°. The horizontal member added stiffness in the x-direction, so the joint moved farther vertically than horizontally.\nAll three members shortened. The negative signs indicate compression. Member 2 carried the largest force, approximately **10,323 lbf**.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true,
          "resultsTable": "Member|Angle|Axial force (lbf)|Axial stress (psi)\n1|135°|−1,698.3|−424.6\n2|45°|−10,322.5|−2,580.6\n3|0°|−8,624.2|−2,156.1"
        },
        {
          "heading": "05 — Model Limitations",
          "body": "The axial stress calculation does not establish whether the members would buckle. Member 2 warrants particular attention because it carries the most compression and is one of the two longest members. The problem gives the cross-sectional area but no section shape, so I could not determine the area moment of inertia needed for a buckling check.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "formatted": true
        }
      ],
      "report": "",
      "reportLabel": "",
      "status": "08/2026-09/2026",
      "trussRevision": 1
    },
    {
      "id": "heat-conduction",
      "title": "2D Heat Conduction",
      "category": "Heat transfer",
      "tools": "",
      "setting": "MATLAB, Finite Difference Method",
      "summary": "How evenly does a hot plate heat up, and how long does it take? We will be using MATLAB and the Finite Difference Method to answer these questions.",
      "cover": "media/finite-difference-grid.webp",
      "alt": "Finite difference grid with a magnified control volume and four neighboring nodes.",
      "crop": "nodes",
      "sections": [
        {
          "heading": "What happens when the plate heats up?",
          "body": "Our team modeled an electrically heated aluminum plate in MATLAB. Heat leaves some surfaces while insulation blocks others. Therefore a single average temperature of the plate is insufficient as it would hide the difference between the hottest and coolest points.",
          "images": [],
          "video": "",
          "code": "",
          "filename": "",
          "part": 1
        },
        {
          "heading": "Where heat enters and leaves",
          "body": "We divided a 584.2 × 25.4 mm cross section into a grid of 24 columns and 3 rows. Heat was generated throughout the plate at 206,202 W/m³. The top, left edge and first 25.4 mm of the bottom lost heat to air at 25 °C. The remaining surfaces were insulated.",
          "images": [
            {
              "src": "media/plate-geometry-air.png",
              "alt": "Hot Plate Geometry",
              "hideCaption": false
            }
          ],
          "video": "",
          "code": "",
          "filename": "",
          "part": 2
        },
        {
          "heading": "Ten unique node types",
          "body": "Nodes with the same neighbors and boundary conditions share one equation. Select a number to highlight its group and see a representative sketch. Try node 50, where only half of the bottom face is exposed to air.",
          "images": [
            {
              "src": "media/plate-1.png",
              "alt": "Node 1 · Upper left corner · Δx = 2Δy",
              "title": "Upper left corner",
              "desc": "Both exposed edges lose heat to air. The corner contains one quarter of a full cell.",
              "start": 1,
              "end": 1,
              "n": 1,
              "links": [
                [
                  2,
                  2
                ],
                [
                  25,
                  8
                ]
              ],
              "bx": 2,
              "by": 8,
              "T": 479.5
            },
            {
              "src": "media/plate-2.png",
              "alt": "Node 4 · Top edge · Δx = 2Δy",
              "title": "Top edge",
              "desc": "Air cools the top face. The half-height cell doubles the weight of the neighbor below.",
              "start": 2,
              "end": 23,
              "n": 4,
              "links": [
                [
                  3,
                  1
                ],
                [
                  5,
                  1
                ],
                [
                  28,
                  8
                ]
              ],
              "bx": 0,
              "by": 8,
              "T": 481.98
            },
            {
              "src": "media/plate-3.png",
              "alt": "Node 24 · Upper right corner · Δx = 2Δy",
              "title": "Upper right corner",
              "desc": "Only the top face loses heat to air. The right face is insulated.",
              "start": 24,
              "end": 24,
              "n": 24,
              "links": [
                [
                  23,
                  2
                ],
                [
                  48,
                  8
                ]
              ],
              "bx": 0,
              "by": 8,
              "T": 490.28
            },
            {
              "src": "media/plate-4.png",
              "alt": "Node 25 · Left edge · Δx = 2Δy",
              "title": "Left edge",
              "desc": "The left face loses heat to air. The half-width cell doubles the weight of the eastern neighbor.",
              "start": 25,
              "end": 25,
              "n": 25,
              "links": [
                [
                  26,
                  2
                ],
                [
                  1,
                  4
                ],
                [
                  49,
                  4
                ]
              ],
              "bx": 2,
              "by": 0,
              "T": 479.64
            },
            {
              "src": "media/plate-5.png",
              "alt": "Node 26 · Interior · Δx = 2Δy",
              "title": "Interior",
              "desc": "All four neighbors conduct heat. Halving the vertical spacing gives each vertical neighbor four times the horizontal weight.",
              "start": 26,
              "end": 47,
              "n": 26,
              "links": [
                [
                  25,
                  1
                ],
                [
                  27,
                  1
                ],
                [
                  2,
                  4
                ],
                [
                  50,
                  4
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 480.36
            },
            {
              "src": "media/plate-6-dy.png",
              "alt": "Node 48 · Right edge · Δx = 2Δy",
              "title": "Right edge",
              "desc": "The insulated right face carries no heat. The western neighbor supplies the only horizontal conduction term.",
              "start": 48,
              "end": 48,
              "n": 48,
              "links": [
                [
                  47,
                  2
                ],
                [
                  24,
                  4
                ],
                [
                  72,
                  4
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 490.48
            },
            {
              "src": "media/plate-7.png",
              "alt": "Node 49 · Lower left corner · Δx = 2Δy",
              "title": "Lower left corner",
              "desc": "Both the left and bottom faces exchange heat with air. Heat also flows through the north and east faces.",
              "start": 49,
              "end": 49,
              "n": 49,
              "links": [
                [
                  50,
                  2
                ],
                [
                  25,
                  8
                ]
              ],
              "bx": 2,
              "by": 8,
              "T": 479.53
            },
            {
              "src": "media/plate-8.png",
              "alt": "Node 50 · Bottom boundary transition · Δx = 2Δy",
              "title": "Bottom boundary transition",
              "desc": "Only the left half of the bottom face is exposed. Its convection term is half that of a fully exposed bottom edge.",
              "start": 50,
              "end": 50,
              "n": 50,
              "links": [
                [
                  49,
                  1
                ],
                [
                  51,
                  1
                ],
                [
                  26,
                  8
                ]
              ],
              "bx": 0,
              "by": 4,
              "T": 480.33
            },
            {
              "src": "media/plate-9-dy.png",
              "alt": "Node 58 · Insulated bottom edge · Δx = 2Δy",
              "title": "Insulated bottom edge",
              "desc": "No heat crosses the bottom face. Only the neighbor above contributes to vertical conduction.",
              "start": 51,
              "end": 71,
              "n": 58,
              "links": [
                [
                  57,
                  1
                ],
                [
                  59,
                  1
                ],
                [
                  34,
                  8
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 486.55
            },
            {
              "src": "media/plate-10.png",
              "alt": "Node 72 · Lower right corner · Δx = 2Δy",
              "title": "Lower right corner",
              "desc": "Both outside faces are insulated. Internally generated heat can leave only through the north and west faces.",
              "start": 72,
              "end": 72,
              "n": 72,
              "links": [
                [
                  71,
                  2
                ],
                [
                  48,
                  8
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 490.54
            },
            {
              "src": "media/nodes-spacing-air.png",
              "alt": "Ten color-coded node types with arrows showing convection on the exposed edges. Δx = 2Δy.",
              "hideCaption": true,
              "nodeKey": true
            }
          ],
          "nodeDeck": true,
          "video": "",
          "code": "",
          "filename": "",
          "part": 31
        },
        {
          "heading": "Steady-state energy balance and nodal equations",
          "body": "At steady state, the plate stores no additional energy. All heat generated in the aluminum leaves through the exposed surfaces.",
          "images": [],
          "video": "",
          "filename": "",
          "code": "",
          "steadyPanel": true,
          "part": 5
        },
        {
          "heading": "Solving 72 equations in MATLAB",
          "body": "Each row of A represents one energy balance. Its main diagonal holds the coefficient of the node itself. The diagonals one position away connect left and right neighbors. Those 24 positions away connect the rows above and below.",
          "images": [],
          "video": "",
          "code": "clc\nclear\nclose all\n\n%% Constants\n\nk = 238;           % W/(m*K)\nh = 10.45;         % W/(m^2*K)\nqgen = 206202;     % W/m^3\nT_inf = 298.15;    % K\ndx = 0.0254;       % Horizontal spacing (m)\ndy = 0.0127;       % Vertical spacing (m)\nW = 1;             % Depth into the page (m)\n\n%% Define coefficients and Biot numbers\n\nu = dy/dx;\nv = dx/dy;\n\nBx = h*dx/k;\nBy = h*dy/k;\n\nG = qgen*dx*dy/k;\n\n%% Define main diagonal of A\n\nmaindiag = zeros(72,1);\n\nmaindiag(1)     = -(u+v+Bx+By)/2;\nmaindiag(2:23)  = -(u+v+Bx);\nmaindiag(24)    = -(u+v+Bx)/2;\nmaindiag(25)    = -(u+v+By);\nmaindiag(26:47) = -2*(u+v);\nmaindiag(48)    = -(u+v);\nmaindiag(49)    = -(u+v+Bx+By)/2;\nmaindiag(50)    = -(u+v+Bx/2);\nmaindiag(51:71) = -(u+v);\nmaindiag(72)    = -(u+v)/2;\n\n%% Define horizontal diagonals\n\ndiag1 = [(u/2)*ones(1,23) 0 u*ones(1,23) ...\n         0 (u/2)*ones(1,23)];\n\ndiagminus1 = diag1;\n\n%% Define vertical diagonals\n\nvertical = [v/2 v*ones(1,22) v/2];\n\ndiagplus24 = [vertical vertical];\n\ndiagminus24 = diagplus24;\n\n%% Build the matrix A using DIAG\n\nA = diag(maindiag) + diag(diag1,1) ...\n    + diag(diagminus1,-1) ...\n    + diag(diagplus24,24) ...\n    + diag(diagminus24,-24);\n\n%% Build the RHS vector C\n\nC = zeros(72,1);\n\nC(1)     = -(Bx+By)*T_inf/2 - G/4;\nC(2:23)  = -Bx*T_inf - G/2;\nC(24)    = -Bx*T_inf/2 - G/4;\nC(25)    = -By*T_inf - G/2;\nC(26:47) = -G;\nC(48)    = -G/2;\nC(49)    = -(Bx+By)*T_inf/2 - G/4;\nC(50)    = -Bx*T_inf/2 - G/2;\nC(51:71) = -G/2;\nC(72)    = -G/4;\n\n%% Solve the system using MLDIVIDE\n\nT = A \\ C;\n\n%% Organize temperatures for contour plot\n\nTplot = zeros(3,24);\n\nTplot(1,:) = T(49:72).';   % Bottom row\nTplot(2,:) = T(25:48).';   % Middle row\nTplot(3,:) = T(1:24).';    % Top row\n\nX = linspace(0,23*dx*1000,24); % mm\nY = linspace(0,2*dy*1000,3);   % mm\n\n%% Create contour plot\n\nfigure(1)\n\ncontourf(X,Y,Tplot,20)\n\naxis equal tight\n\nxlabel('X-Axis Distance (mm)')\nylabel('Y-Axis Distance (mm)')\n\ncb = colorbar('southoutside');\ncb.Label.String = 'Temperature (K)';\n\ntitle('Hot Plate 2-D Steady-State Contour Plot')\n\n%% Conservation of energy\n\ntheta = T - T_inf;\n\n% Heat loss through top surface\nQtop = h*W*dx*(theta(1)/2 + sum(theta(2:23)) ...\n       + theta(24)/2);\n\n% Heat loss through left surface\nQleft = h*W*dy*(theta(1)/2 + theta(25) ...\n        + theta(49)/2);\n\n% Heat loss through exposed bottom surface\nQbottom = h*W*dx*(theta(49) + theta(50))/2;\n\n% Total heat generated\nQgenerated = qgen*(23*dx)*(2*dy)*W;\n\n% Total heat dissipated\nQout = Qtop + Qleft + Qbottom;\n\n%% Display results\n\nfprintf('Minimum temperature = %.4f K\\n',min(T))\n\nfprintf('Maximum temperature = %.4f K\\n',max(T))\n\nfprintf('Heat generated = %.4f W\\n',Qgenerated)\n\nfprintf('Heat lost = %.4f W\\n',Qout)\n\nfprintf('Energy balance error = %.3e W\\n', ...\n        abs(Qgenerated-Qout))\n",
          "filename": "HotPlate_SteadyState.m",
          "part": 6
        },
        {
          "heading": "Where the plate gets hottest",
          "body": "The upper-left corner loses heat through two exposed faces. The lower-right corner touches two insulated faces, so heat there must travel through the aluminum before it can escape.",
          "images": [
            {
              "src": "media/steady-matlab.webp",
              "alt": "Hot plate steady-state temperature distribution in kelvin",
              "hideCaption": true
            }
          ],
          "video": "",
          "code": "",
          "filename": "",
          "part": 7
        },
        {
          "heading": "Transient energy balance and nodal equations",
          "body": "During warm-up, the plate generates heat faster than it releases heat to the air. The difference increases the thermal energy stored in the aluminum.",
          "images": [
            {
              "src": "media/plate-1.png",
              "alt": "Node 1 · Upper left corner · Δx = 2Δy",
              "title": "Upper left corner",
              "desc": "Both exposed edges lose heat to air. The corner contains one quarter of a full cell.",
              "start": 1,
              "end": 1,
              "n": 1,
              "links": [
                [
                  2,
                  2
                ],
                [
                  25,
                  8
                ]
              ],
              "bx": 2,
              "by": 8,
              "T": 479.5,
              "limit": 0.6582732971060902,
              "finalK": 729.9430821393131
            },
            {
              "src": "media/plate-2.png",
              "alt": "Node 4 · Top edge · Δx = 2Δy",
              "title": "Top edge",
              "desc": "Air cools the top face. The half-height cell doubles the weight of the neighbor below.",
              "start": 2,
              "end": 23,
              "n": 4,
              "links": [
                [
                  3,
                  1
                ],
                [
                  5,
                  1
                ],
                [
                  28,
                  8
                ]
              ],
              "bx": 0,
              "by": 8,
              "T": 481.98,
              "limit": 0.6584200597706473,
              "finalK": 732.2914911769991
            },
            {
              "src": "media/plate-3.png",
              "alt": "Node 24 · Upper right corner · Δx = 2Δy",
              "title": "Upper right corner",
              "desc": "Only the top face loses heat to air. The right face is insulated.",
              "start": 24,
              "end": 24,
              "n": 24,
              "links": [
                [
                  23,
                  2
                ],
                [
                  48,
                  8
                ]
              ],
              "bx": 0,
              "by": 8,
              "T": 490.28,
              "limit": 0.6584200597706473,
              "finalK": 740.1571659639293
            },
            {
              "src": "media/plate-4.png",
              "alt": "Node 25 · Left edge · Δx = 2Δy",
              "title": "Left edge",
              "desc": "The left face loses heat to air. The half-width cell doubles the weight of the eastern neighbor.",
              "start": 25,
              "end": 25,
              "n": 25,
              "links": [
                [
                  26,
                  2
                ],
                [
                  1,
                  4
                ],
                [
                  49,
                  4
                ]
              ],
              "bx": 2,
              "by": 0,
              "T": 479.64,
              "limit": 0.658566887891552,
              "finalK": 730.0722950970932
            },
            {
              "src": "media/plate-5.png",
              "alt": "Node 26 · Interior · Δx = 2Δy",
              "title": "Interior",
              "desc": "All four neighbors conduct heat. Halving the vertical spacing gives each vertical neighbor four times the horizontal weight.",
              "start": 26,
              "end": 47,
              "n": 26,
              "links": [
                [
                  25,
                  1
                ],
                [
                  27,
                  1
                ],
                [
                  2,
                  4
                ],
                [
                  50,
                  4
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 480.36,
              "limit": 0.6587137815126051,
              "finalK": 730.7564180573293
            },
            {
              "src": "media/plate-6-dy.png",
              "alt": "Node 48 · Right edge · Δx = 2Δy",
              "title": "Right edge",
              "desc": "The insulated right face carries no heat. The western neighbor supplies the only horizontal conduction term.",
              "start": 48,
              "end": 48,
              "n": 48,
              "links": [
                [
                  47,
                  2
                ],
                [
                  24,
                  4
                ],
                [
                  72,
                  4
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 490.48,
              "limit": 0.6587137815126051,
              "finalK": 740.3420191213646
            },
            {
              "src": "media/plate-7.png",
              "alt": "Node 49 · Lower left corner · Δx = 2Δy",
              "title": "Lower left corner",
              "desc": "Both the left and bottom faces exchange heat with air. Heat also flows through the north and east faces.",
              "start": 49,
              "end": 49,
              "n": 49,
              "links": [
                [
                  50,
                  2
                ],
                [
                  25,
                  8
                ]
              ],
              "bx": 2,
              "by": 8,
              "T": 479.53,
              "limit": 0.6582732971060902,
              "finalK": 729.9674302279225
            },
            {
              "src": "media/plate-8.png",
              "alt": "Node 50 · Bottom boundary transition · Δx = 2Δy",
              "title": "Bottom boundary transition",
              "desc": "Only the left half of the bottom face is exposed. Its convection term is half that of a fully exposed bottom edge.",
              "start": 50,
              "end": 50,
              "n": 50,
              "links": [
                [
                  49,
                  1
                ],
                [
                  51,
                  1
                ],
                [
                  26,
                  8
                ]
              ],
              "bx": 0,
              "by": 4,
              "T": 480.33,
              "limit": 0.658566887891552,
              "finalK": 730.7269883615942
            },
            {
              "src": "media/plate-9-dy.png",
              "alt": "Node 58 · Insulated bottom edge · Δx = 2Δy",
              "title": "Insulated bottom edge",
              "desc": "No heat crosses the bottom face. Only the neighbor above contributes to vertical conduction.",
              "start": 51,
              "end": 71,
              "n": 58,
              "links": [
                [
                  57,
                  1
                ],
                [
                  59,
                  1
                ],
                [
                  34,
                  8
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 486.55,
              "limit": 0.6587137815126051,
              "finalK": 736.6234417836804
            },
            {
              "src": "media/plate-10.png",
              "alt": "Node 72 · Lower right corner · Δx = 2Δy",
              "title": "Lower right corner",
              "desc": "Both outside faces are insulated. Internally generated heat can leave only through the north and west faces.",
              "start": 72,
              "end": 72,
              "n": 72,
              "links": [
                [
                  71,
                  2
                ],
                [
                  48,
                  8
                ]
              ],
              "bx": 0,
              "by": 0,
              "T": 490.54,
              "limit": 0.6587137815126051,
              "finalK": 740.4036360737178
            }
          ],
          "nodeDeck": true,
          "video": "",
          "code": "",
          "filename": "",
          "transient": true,
          "part": 8
        },
        {
          "heading": "Tracking the temperature in MATLAB",
          "body": "We compared each node with its own steady-state temperature. For each node, we divided the remaining temperature difference by its full predicted rise, then averaged the absolute values across all 72 nodes.",
          "images": [],
          "video": "",
          "code": "clc\nclear\nclose all\n\n%% Constants\nk = 238;               % W/(m*K)\nh = 10.45;             % W/(m^2*K)\nqgen = 206202;         % W/m^3\nT_inf = 298.15;        % K\nT_initial = 298.15;    % K\nrho = 2700;            % kg/m^3\ncp = 900;              % J/(kg*K)\nW = 1;                 % Depth into the page (m)\nL = 0.5842;            % Plate width (m)\nH = 0.0254;            % Plate height (m)\n\ndx = L/23;             % Horizontal spacing (m)\ndy = H/2;              % Vertical spacing (m)\n\n% Thermal diffusivity\nalpha = k/(rho*cp);\n\n% Biot numbers\nBx = h*dx/k;\nBy = h*dy/k;\n\n%% Stability criterion\n\nr = 2*alpha*(1/dx^2 + 1/dy^2);\nrx = 2*h/(rho*cp*dx);\nry = 2*h/(rho*cp*dy);\n\ndeltat_1 = 1/(r+rx+ry);    % Node 1\ndeltat_2 = 1/(r+ry);       % Nodes 2-23\ndeltat_3 = 1/(r+ry);       % Node 24\ndeltat_4 = 1/(r+rx);       % Node 25\ndeltat_5 = 1/r;            % Nodes 26-47\ndeltat_6 = 1/r;            % Node 48\ndeltat_7 = 1/(r+rx+ry);    % Node 49\ndeltat_8 = 1/(r+ry/2);     % Node 50\ndeltat_9 = 1/r;            % Nodes 51-71\ndeltat_10 = 1/r;           % Node 72\n\n% Select the smallest allowable time step\ndeltat = min([deltat_1 deltat_2 deltat_3 deltat_4 ...\n    deltat_5 deltat_6 deltat_7 deltat_8 deltat_9 deltat_10]);\n\n%% Fourier numbers\n\nFx = alpha*deltat/dx^2;\nFy = alpha*deltat/dy^2;\n\n%% Define coefficients\n\nUx = 2*Bx*Fx;\nUy = 2*By*Fy;\n\n% Heat generation term\nS = qgen*deltat/(rho*cp);\n\n% Coefficients multiplying T_inf\nbeta = zeros(72,1);\n\nbeta(1) = Ux + Uy;         % Node 1\nbeta(2:23) = Uy;           % Nodes 2-23\nbeta(24) = Uy;             % Node 24\nbeta(25) = Ux;             % Node 25\nbeta(26:47) = 0;           % Nodes 26-47\nbeta(48) = 0;              % Node 48\nbeta(49) = Ux + Uy;        % Node 49\nbeta(50) = Uy/2;           % Node 50\nbeta(51:71) = 0;           % Nodes 51-71\nbeta(72) = 0;              % Node 72\n\n%% Build the diagonals of the matrix\n\n% Main diagonal\nmaindiag = 1 - 2*Fx - 2*Fy - beta;\n\n% Remove small numerical roundoff errors\nmaindiag(abs(maindiag) < 1e-15) = 0;\n\n% Positive 1 diagonal (East neighbors)\ndiagplus1 = Fx*ones(1,71);\n\ndiagplus1([1 25 49]) = 2*Fx;\ndiagplus1([24 48]) = 0;\n\n% Negative 1 diagonal (West neighbors)\ndiagminus1 = Fx*ones(1,71);\n\ndiagminus1([23 47 71]) = 2*Fx;\ndiagminus1([24 48]) = 0;\n\n% Positive 24 diagonal (South neighbors)\ndiagplus24 = [2*Fy*ones(1,24) Fy*ones(1,24)];\n\n% Negative 24 diagonal (North neighbors)\ndiagminus24 = [Fy*ones(1,24) 2*Fy*ones(1,24)];\n\n%% Build the matrix using DIAG\n\nP = diag(maindiag) + diag(diagplus1,1) ...\n    + diag(diagminus1,-1) ...\n    + diag(diagplus24,24) ...\n    + diag(diagminus24,-24);\n\n% Constant terms from convection and heat generation\nC = beta*T_inf + S;\n\n% Combine the matrix and constant terms\nA = [P C];\n\n%% Calculate steady-state temperatures\n\n% At steady state, Tss = P*Tss + C\n\nTss = (eye(72) - P) \\ C;\n\n%% Define control volumes for energy balance\n\n% Full control volumes\nV = dx*dy*W*ones(72,1);\n\n% Quarter control volumes\nV([1 24 49 72]) = 0.25*dx*dy*W;\n\n% Half control volumes\nV([2:23 25 48 50:71]) = 0.5*dx*dy*W;\n\n%% Define exposed lengths for convection\n\nLexp = zeros(72,1);\n\nLexp(1) = dx/2 + dy/2;\nLexp(2:23) = dx;\nLexp(24) = dx/2;\nLexp(25) = dy;\nLexp(49) = dx/2 + dy/2;\nLexp(50) = dx/2;\n\n%% Steady-state energy balance\n\nQin = 0;\n\nQgen = qgen*L*H*W;\n\nQout_ss = h*W*sum(Lexp.*(Tss - T_inf));\n\nSS_error = abs(Qin + Qgen - Qout_ss);\n\n%% Initial temperature distribution\n\nT = T_initial*ones(72,1);\n\nT_history = T;\n\nstep = 0;\nmeanerr = 1;\nmaxResidual = 0;\n\n%% March forward in time\n\nwhile meanerr >= 0.05\n\n    % Store previous temperatures\n    Told = T;\n\n    previousError = meanerr;\n\n    % Advance to the next time step\n    T = A*[Told; 1];\n\n    % Update step counter\n    step = step + 1;\n\n    % Store temperatures at every time step\n    T_history(:,step+1) = T;\n\n    % Calculate normalized error\n    err = abs((Tss - T)./(Tss - T_initial));\n\n    % Calculate average error across all 72 nodes\n    meanerr = mean(err);\n\n    %% Transient energy balance\n\n    % Heat lost through convection\n    Qout = h*W*sum(Lexp.*(Told - T_inf));\n\n    % Rate of thermal energy storage\n    dEst_dt = rho*cp*sum(V.*(T - Told))/deltat;\n\n    % Energy balance error\n    residual = Qin + Qgen - Qout - dEst_dt;\n\n    maxResidual = max(maxResidual,abs(residual));\n\nend\n\n%% Final temperatures and time\n\nTfinal = T;\n\nTprev = Told;\n\ntime = (0:step)*deltat;\n\ntotal_time = step*deltat;\n\n%% Display results\n\ndisp('----- TRANSIENT RESULTS -----')\n\nfprintf('Time step = %.10f s\\n',deltat)\n\nfprintf('Fourier number x = %.10f\\n',Fx)\nfprintf('Fourier number y = %.10f\\n',Fy)\n\nfprintf('Biot number x = %.10f\\n',Bx)\nfprintf('Biot number y = %.10f\\n',By)\n\nfprintf('Number of iterations = %d\\n',step)\n\nfprintf('Total time = %.4f seconds\\n',total_time)\nfprintf('Total time = %.4f hours\\n',total_time/3600)\n\nfprintf('Previous average error = %.6f%%\\n',100*previousError)\nfprintf('Final average error = %.6f%%\\n',100*meanerr)\n\nfprintf('Minimum transient temperature = %.4f K\\n',min(Tfinal))\nfprintf('Maximum transient temperature = %.4f K\\n',max(Tfinal))\n\nfprintf('Minimum steady-state temperature = %.4f K\\n',min(Tss))\nfprintf('Maximum steady-state temperature = %.4f K\\n',max(Tss))\n\n%% Display steady-state energy balance\n\ndisp('----- STEADY-STATE ENERGY BALANCE -----')\n\nfprintf('Heat input = %.6f W\\n',Qin)\nfprintf('Heat generation = %.6f W\\n',Qgen)\nfprintf('Heat loss = %.6f W\\n',Qout_ss)\nfprintf('Energy balance error = %.6e W\\n',SS_error)\n\n%% Display transient energy balance\n\ndisp('----- TRANSIENT ENERGY BALANCE -----')\n\nfprintf('Heat input = %.6f W\\n',Qin)\nfprintf('Heat generation = %.6f W\\n',Qgen)\nfprintf('Heat loss = %.6f W\\n',Qout)\nfprintf('Energy storage rate = %.6f W\\n',dEst_dt)\nfprintf('Qgen - Qout = %.6f W\\n',Qgen-Qout)\nfprintf('Energy balance error = %.6e W\\n',abs(residual))\nfprintf('Maximum energy balance error = %.6e W\\n',maxResidual)\n\n%% Animated contour plot\n\nX = linspace(0,584.2,24);   % mm\nY = linspace(0,25.4,3);     % mm\n\n% Display 301 frames from initial to final temperature\nframes = round(linspace(1,step+1,301));\n\n% Change to true to save the animation as an MP4\nsaveVideo = false;\n\nfigure(1)\n\nset(gcf,'Color','w','Position',[60 100 1100 340])\nset(gcf,'Resize','off')\n\nax = axes;\n\nhold(ax,'on')\n\ncolormap(ax,parula(256))\n\nclim(ax,[T_initial max(Tss)])\n\ncb = colorbar(ax,'southoutside');\ncb.Label.String = 'Temperature (K)';\n\ncb.Position = [0.20 0.18 0.60 0.045];\nax.Position = [0.09 0.49 0.85 0.31];\n\naxis(ax,'equal')\n\nxlim(ax,[0 584.2])\nylim(ax,[0 25.4])\n\nset(ax,'YDir','normal')\n\nset(ax,'YTick',[0 25.4])\nset(ax,'XTick',[0 100 200 300 400 500 584.2])\n\nxlabel(ax,'X-Axis Distance (mm)')\nylabel(ax,'Y-Axis Distance (mm)')\n\nbox(ax,'on')\n\n\n\n%% Animate temperature distribution\n\nfor j = frames\n\n    Tframe = T_history(:,j);\n\n    Tplot = zeros(3,24);\n\n    Tplot(1,:) = Tframe(49:72).';   % Bottom row\n    Tplot(2,:) = Tframe(25:48).';   % Middle row\n    Tplot(3,:) = Tframe(1:24).';    % Top row\n\n    cla(ax)\n\n    if j == 1\n\n        % Initial uniform temperature\n        imagesc(ax,[0 584.2],[0 25.4],Tplot)\n\n    else\n\n        levels = linspace(min(Tframe)-1e-8, ...\n            max(Tframe)+1e-8,41);\n\n        contourf(ax,X,Y,Tplot,levels,'LineColor','none')\n\n    end\n\n    set(ax,'YDir','normal')\n\n    title(ax,sprintf(['Hot Plate Transient Temperature Distribution' ...\n        '     |     Time = %.2f s'],time(j)))\n\n    drawnow\n\n    \n\nend\n",
          "filename": "HotPlate_Transient.m",
          "part": 10
        },
        {
          "heading": "How long does warm-up take?",
          "body": "Starting at 25 °C, we used the forward Euler method to update each node every 0.658 seconds. After 24,767 steps (4 hours and 32 minutes), the average fraction of the temperature rise still remaining fell below 5% for the first time.",
          "images": [],
          "video": "media/transient_response.mp4",
          "code": "",
          "filename": "",
          "part": 11
        },
        {
          "heading": "What the model tells us",
          "body": "The model predicts an 11.04 °C difference across the plate even after temperatures stabilize. The insulated corner stays hottest, so a sensor near the exposed corner would underestimate the peak temperature.\n\nThe energy check confirms that the numerical model accounts for the generated heat. Testing a real plate would also require checking our assumptions of constant material properties, uniform heat generation and negligible radiation, especially at these high temperatures.",
          "images": [],
          "video": "",
          "code": "",
          "filename": "",
          "part": 12
        }
      ],
      "report": "",
      "reportLabel": "",
      "status": "03/2026-5/2026",
      "heatRevision": 17
    },
    {
      "id": "gear-design",
      "title": "Gear Design",
      "category": "Mechanical design",
      "tools": "",
      "setting": "",
      "summary": "",
      "cover": "",
      "alt": "",
      "crop": "photo",
      "sections": [],
      "report": "",
      "reportLabel": "",
      "status": "In progress"
    }
  ],
  "banners": {
    "home": {
      "src": "media/banner-home.webp",
      "focus": 55
    },
    "projects": {
      "src": "media/banner-projects.webp",
      "focus": 50
    },
    "resume": {
      "src": "media/banner-resume.webp",
      "focus": 44
    },
    "about": {
      "src": "media/banner-about.webp",
      "focus": 47
    }
  },
  "headshot": {
    "src": "media/headshot.webp",
    "alt": "Daniel Ronnachatchai"
  }
};
