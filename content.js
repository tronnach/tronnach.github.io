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
  "resume": "files/daniel-ronnachatchai-resume.pdf",
  "resumePreview": "media/resume-winter-2026.png",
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
      "title": "Simulation & analysis",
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
      "tools": "Arduino, RF24, 3D printing",
      "setting": "Team project · Mechatronics",
      "summary": "We built a two-wheel robot that could turn around on its own, navigate an obstacle course by radio, and bring an object back to the starting line.",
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
          "heading": "Steering by radio",
          "body": "Our handheld controller sent the joystick position over a radio link. On the robot, an Arduino translated each coordinate pair into a speed and direction for each motor. Slowing the inside wheel gave us a tighter turn around obstacles.",
          "images": [
            {
              "src": "media/joystick.jpg",
              "alt": "The handheld joystick and radio transmitter."
            },
            {
              "src": "media/robot-overhead.jpg",
              "alt": "The receiver, motor shield, and wiring on the chassis."
            }
          ],
          "video": "eQJRk0BP16w",
          "filename": "course-receiver.ino",
          "code": "#include <Wire.h>\n#include <Adafruit_MotorShield.h>\n#include \"utility/Adafruit_MS_PWMServoDriver.h\"\n#define x_axis A1\n#define y_axis A0\n#include <SPI.h>\n#include <nRF24L01.h>\n#include <RF24.h>\n#define CE_PIN 9\n#define CSN_PIN 8\n\nAdafruit_MotorShield AFMS = Adafruit_MotorShield();\nAdafruit_DCMotor *myMotor1 = AFMS.getMotor(4);\nAdafruit_DCMotor *myMotor2 = AFMS.getMotor(1);\n\nRF24 radio(CE_PIN, CSN_PIN);\nconst byte address[6] = \"DM330\";\n\nvoid setup() {\n  AFMS.begin();// intiitlzie shield\n  while (!Serial);\n    Serial.begin(9600);\n  radio.begin();\n\n  //set the address\n  radio.openReadingPipe(0, address);\n\n  //Set module as receiver\n  radio.startListening();\n\n}\n\nvoid loop() {\n\n  if (radio.available())\n  {\n    int joystick[2];\n    radio.read(&joystick, sizeof(joystick));\n    int x=joystick[0];\n    int y= joystick[1];\n\n    Serial.print(x);\n    Serial.print(\",\");\n    Serial.println(y);\n\n    if ((x<=1023&& x>1000)&& (y<700&&y>=520)){//straight\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(150);// both wheels need to be same speed\n      myMotor2->setSpeed(150);// both wheels need to be same speed\n\n    }\n    else if ((y<=1023&&y>1000) && (x<600&&x>500)){//sharp right turn\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(1);//right wheel needs to be very slow\n      myMotor2->setSpeed(150);// left wheel needs to be faster\n    }\n    else if ((y>=0&&y<=100) && (x<600&&x>500)){//sharp left turn\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(150);//right wheel needs to be faster\n      myMotor2->setSpeed(1);}//left wheel slower\n\n    else if ((y<=1023&&y>=1000) && (x<=1023&&x>800)){//forward right\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(75);\n      myMotor2->setSpeed(150);}\n\n    else if ((x<=1023&&x>=1000) && (y<400&&y>=0)){//forward left\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(150);\n      myMotor2->setSpeed(75);}\n\n    else if ((x>=0&&x<=100) && (y<700&&y>500)){//backwards\n      myMotor1->run(BACKWARD);//right wheel\n      myMotor2->run(BACKWARD);//left wheel\n      myMotor1->setSpeed(150);\n      myMotor2->setSpeed(150);}\n\n    else if ((y<=1023&&y>=1000) && (x<400&&x>=0)){//reverse right\n      myMotor1->run(BACKWARD);//right wheel\n      myMotor2->run(BACKWARD);//left wheel\n      myMotor1->setSpeed(75);\n      myMotor2->setSpeed(150);}\n\n    else if ((y>=0&&y<=100) && (x<450&&x>=0)){//reverse left\n      myMotor1->run(BACKWARD);//right wheel\n      myMotor2->run(BACKWARD);//left wheel\n      myMotor1->setSpeed(75);\n      myMotor2->setSpeed(150);}\n\n    else if ((y<530&&y>520) && (x<600&&x>500)){//stationary\n      myMotor1->run(FORWARD);//right wheel\n      myMotor2->run(FORWARD);//left wheel\n      myMotor1->setSpeed(0);//right wheel needs to be very slow\n      myMotor2->setSpeed(0);}// left wheel needs to be faster\n\n  }\n\n}\n"
        },
        {
          "heading": "Picking up a binder clip",
          "body": "The last run added a pickup task. We made a loop from a zip tie, clipped it to a binder clip, and mounted a popsicle stick on a servo. A button on the controller let us raise the stick through the loop, carry the clip, and put it down again.",
          "images": [
            {
              "src": "media/robot-side.jpg",
              "alt": "A side view of the servo arm lifting the zip-tie loop."
            }
          ],
          "video": "X8nKb4q2Zhk",
          "filename": "retrieval-transmitter.ino",
          "code": "#include <Wire.h>\n#include <Adafruit_MotorShield.h>\n#include \"utility/Adafruit_MS_PWMServoDriver.h\"\n#define x_axis A1\n#define y_axis A0\n#define button 2\n#include <SPI.h>\n#include <nRF24L01.h>\n#include <RF24.h>\n#define CE_PIN 9\n#define CSN_PIN 8\nint control;\n\nRF24 radio(CE_PIN, CSN_PIN);\nconst byte address[6] = \"DM330\";\n\nvoid setup() {\n  pinMode(button, INPUT);\n  Serial.begin(9600);\n  radio.begin();\n\n  //set the address\n  radio.openWritingPipe(address);\n  //Set module as receiver\n  radio.stopListening();\n\n}\n\nvoid loop() {\n\n  int x=analogRead(x_axis);\n  int y=analogRead(y_axis);\n  int b = digitalRead(button);\n  //Serial.println(b);\n\n  if (x > 950){\n    control = 1;\n  }\n  else if(x < 150){\n    control = 2;\n  }\n  else if(y > 950){\n    control = 3;\n  }\n  else if(y < 150){\n    control = 4;\n  }\n  else if(b == HIGH){\n    control = 5;\n    delay(250);\n  }\n  else control = 0;\n  radio.write(&control, sizeof(control));\n  Serial.println(control);\n}\n"
        },
        {
          "heading": "Early attempts",
          "body": "These two runs show the setup before we got the motion right.",
          "images": [],
          "video": "xTLzn0gvDcU",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Second trial",
          "body": "",
          "images": [],
          "video": "Krchd067LKQ",
          "filename": "",
          "code": ""
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": ""
    },
    {
      "id": "vehicle-impact",
      "title": "Vehicle Crash Analysis",
      "category": "Simulation",
      "tools": "ANSYS Explicit Dynamics, Inventor",
      "setting": "Team project · ME 445",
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
      "report": "files/vehicle-impact.pdf",
      "reportLabel": "Project report",
      "status": ""
    },
    {
      "id": "fiber-alignment",
      "title": "Fiber Alignment in SLA 3D Printing",
      "category": "Materials",
      "tools": "Autodesk Inventor, MicroPython, SLA",
      "setting": "Research · Advanced Materials and Manufacturing Lab",
      "summary": "I used electromagnets to control the orientation of cobalt fibers in resin during stereolithography printing.",
      "cover": "media/electromagnets.png",
      "alt": "The lab’s copper-wound electromagnets for aligning fibers.",
      "crop": "coils",
      "sections": [
        {
          "heading": "Designing a test specimen",
          "body": "I modeled a 1 × 1 × 0.25 in specimen in Autodesk Inventor. Keeping the external geometry consistent gave us a way to study how fiber orientation affected the printed material.",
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
          "body": "I wrote MicroPython instructions to switch the magnetic field between 0° and 90° orientations. The cobalt fibers respond to the field while the resin is still liquid, so the printer can cure the layer with the fibers aligned.",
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
          "body": "After printing, I washed off uncured resin with isopropyl alcohol and cured the specimen under UV light for 90 seconds. That gave us samples for mechanical testing.",
          "images": [
            {
              "src": "media/rinse.jpg",
              "alt": "The post-print wash station."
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
      "status": ""
    },
    {
      "id": "thermal-interfaces",
      "title": "BAE Systems Thermal Testing Apparatus",
      "category": "Heat Transfer",
      "tools": "",
      "setting": "Autodesk Inventor, Ansys Mechanical, 3D Printing, CNC Machine",
      "summary": "The GMU capstone team is designing and fabricating a testing apparatus to validate the thermal conductivity TIM pastes for aerospace applications.",
      "cover": "media/capstone.webp",
      "alt": "CAD drawing of the thermal testing fixture and mounting plate",
      "crop": "contain",
      "sections": [
        {
          "heading": "1. Overview & Role",
          "body": "Following the discontinuation of aerospace thermal putty **TIM-Putty 616**, our six-person GMU senior capstone team partnered with **BAE Systems** to screen replacement thermal interface materials (TIMs) and design a repeatable apparatus for evaluating thermal performance under space-relevant conditions (vacuum and thermal cycling). My work supported the requirements trade study, initial ASTM D5470-inspired apparatus concepting, and MVP design refinement based on BAE Systems feedback.",
          "formatted": true,
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "2. Design & Constraints",
          "body": "- **Thermal & Power Specs:** Target thermal conductivity ≥ 2.4 W/(m·K), heat dissipation from **5 W to 25 W**, and effective contact area of **1.2–1.6 in²**.\n- **Operating Environment:** **−40°C to +150°C** operating range, vacuum compatibility, and multi-thousand-hour thermal cycling endurance.\n- **Aerospace & Mechanical Criteria:** Low outgassing (TML ≤ 1.0%, CVCM ≤ 0.1% / ASTM E595 limits), silicone-free / non-curing behavior, reworkability without damaging mating surfaces, and thixotropic conformability.\n- **Scope & Hardware Constraints:** Planned for **4 apparatus units (2 pairs)** interfacing with BAE Systems' thermal cycling/vacuum equipment and heat sink, outputting raw sensor readings for BAE Systems data processing while excluding insignificant MVP thermal-expansion mitigation hardware.",
          "formatted": true,
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "3. Engineering Process & Iterations",
          "body": "- **Trade Study & Shortlisting:** Evaluated commercial TIM candidates against BAE Systems' thermal, outgassing, temperature, and reworkability specs. Shortlisted **Laird Tputty SF560**, **LiPOLY N-Putty5**, and **T-Global TG-N800**, with **Laird Tputty SF560** and **LiPOLY N-Putty5** selected for deeper evaluation and procured in Fall 2026.\n- **Apparatus Concept & MVP Pivot:** Started with a concept modeled on **ASTM D5470** using a 1D axial steady-state stack (upper heater, hot/mounted block, TIM bond line, cold block, and aluminum base plate with multi-sensor instrumentation). Incorporated BAE Systems feedback to harden the architecture for space-environment testing, streamline part count into an MVP design, and scope out minor thermal-expansion compensation after initial calculations showed negligible impact.\n- **Open Items Tracked:** Documented unresolved items (such as exact outgassing standard verification, vibration profile specifics, and rework residue limits) to lock down ahead of Spring 2027 fabrication.",
          "formatted": true,
          "images": [
            {
              "src": "media/laird-sf560.webp",
              "alt": "Laird Tputty SF560",
              "afterBullet": 1,
              "compact": true
            },
            {
              "src": "media/lipoly-n-putty5.webp",
              "alt": "LiPOLY N-Putty5",
              "afterBullet": 1,
              "compact": true
            },
            {
              "src": "media/capstone.webp",
              "alt": "MVP thermal testing apparatus — CAD drawing",
              "afterBullet": 2
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "4. Current Status & Planned Next Steps",
          "body": "- **Completed (Fall 2026):** Completed requirements review, TIM trade study, PDR, MVP design/presentation, and initial material purchases (LiPOLY N-Putty5, Laird Tputty SF560, and PLA filament).\n- **Planned (Spring 2027):** Finalize drawings and projected hardware BOM (thermocouples, heat sources, heat sinks, copper bars, Al 6061-T6, and fasteners), fabricate and assemble **4 units**, run baseline thermal checks, and support BAE Systems vacuum/thermal cycling tests through Final Capstone Day.",
          "formatted": true,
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
      "tools": "MATLAB, Simulink, Inventor",
      "setting": "Team project · ME 432",
      "summary": "We designed and simulated a power-assisted cart that responds to a push or pull at its handle and approaches walking speed smoothly.",
      "cover": "media/cart.png",
      "alt": "Dimensioned engineering drawing of the proposed cart.",
      "crop": "drawing",
      "sections": [
        {
          "heading": "From a push to a speed command",
          "body": "A force sensor at the handle would tell the controller which way to assist. Two geared motors would drive the wheels, with encoders feeding speed and direction back to the controller. We included a separate braking input in the design.",
          "images": [
            {
              "src": "media/cart-sketch.jpg",
              "alt": "Our starting concept for the handle, drive, and feedback hardware."
            },
            {
              "src": "media/cart.png",
              "alt": "Frame dimensions and isometric view."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Tuning the response",
          "body": "We modeled straight-line motion on level ground, combining the cart and payload into one mass. Proportional control left an offset at steady speed. Adding integral action drove that error down while we tuned the response to avoid overshoot.",
          "images": [
            {
              "src": "media/blocks.jpg",
              "alt": "Initial control loop and emergency stop concept."
            },
            {
              "src": "media/simulink.jpg",
              "alt": "The closed-loop PI model in Simulink."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Walking speed in simulation",
          "body": "At a target of 2.5 mph (1.12 m/s), the simulated response settled in about 1.12 seconds with no overshoot. The rise time was 0.64 seconds. These results describe the model under its level-ground assumptions. A physical prototype would still need testing with different loads and surfaces.",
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
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "files/cart-control.pdf",
      "reportLabel": "Project report · pages 1–9",
      "status": ""
    },
    {
      "id": "radar-tracking",
      "title": "Arduino Radar & Object Tracking",
      "category": "Mechatronics",
      "tools": "Arduino C++, NewPing, Servo",
      "setting": "Individual project · Mechatronics",
      "summary": "I built an ultrasonic scanner that warns when an object gets close, identifies nearby walls, and points the sensor at a detected object.",
      "cover": "media/radar.jpg",
      "alt": "Breadboard, Arduino, and ultrasonic sensor on a servo mount.",
      "crop": "photo",
      "sections": [
        {
          "heading": "Proximity warning",
          "body": "I divided distance readings into three ranges. A green light indicated the clear range, a slower beep warned of a nearby object, and a red light with a faster beep signaled the closest range.",
          "images": [],
          "video": "Op22YCyyKvQ",
          "filename": "proximity.ino",
          "code": "// sources: in class assigments and Prof Berg's slide shows\n#define redled 2  // ledppin\n#define greenled 3\n#define blueled 4\n#define TRIGGER_PIN 9                                //pin for sensor\n#define ECHO_PIN 10                                  //pin for sensor\n#define buzz 11                                      //buzzer pin\n#include <NewPing.h>                                 // sensor library\n#define MAX_DISTANCE 157                             // in inches\nNewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE);  // sonar with the following parameters\n\nvoid setup() {\n  Serial.begin(9600);       // for serial miniro\n  pinMode(redled, OUTPUT);  // leds are ouput\n  pinMode(greenled, OUTPUT);\n  pinMode(blueled, OUTPUT);\n  pinMode(buzz, OUTPUT);  //buzzer is uutput\n\n}\n\nvoid loop() {\n\n  int distance = sonar.ping_in();   // store mt reading in varable called distacne\n  Serial.print(\"The distance is \");  // prints out what the distnace is\n  Serial.print(distance);\n  Serial.println(\" in\");\n  delay(400);// alil delay so it dont print too fast\n\n  if (distance >= 17 && distance < 157) {  // the safe zone\n\n    analogWrite(greenled, 255);// turn n green led only\n    analogWrite(redled, 0);\n    analogWrite(blueled, 0);\n    digitalWrite(buzz, LOW);// dont rlly need this but for formality; no buzzer in safe distnace\n    Serial.print(\"Safe zone   \");\n\n  }\n\n  else if (distance >= 10 && distance < 17) {// warning zone\n\n    analogWrite(greenled, 100);// this combo makes yelllowish color\n    analogWrite(redled, 255);\n    analogWrite(blueled, 0);\n    digitalWrite(buzz, HIGH);// this attempts to simulate beeping on and off\n    delay(150);// control the speed of beeping with delay\n    digitalWrite(buzz, LOW);\n    delay(150);\n    Serial.print(\"Warning, a lil close   \");\n\n  } else if (distance >= 0 && distance < 10) {//danger zone\n\n    analogWrite(greenled, 0);\n    analogWrite(redled, 255);// full red\n    analogWrite(blueled, 0);\n    digitalWrite(buzz, HIGH);\n    delay(50);// even faster beeping with delay\n    digitalWrite(buzz, LOW);\n    delay(50);\n    Serial.print(\"STOP DANGER   \");\n  }\n}\n"
        },
        {
          "heading": "Reading the surroundings",
          "body": "I mounted the sensor on a servo with a 3D-printed bracket. The program checks 0°, 90°, and 180°, then uses those readings to classify the surroundings as open space, a corridor, a wall, or a corner. The serial monitor displays the result.",
          "images": [],
          "video": "15kZuafzmAg",
          "filename": "surroundings.ino",
          "code": "//In class assignments and Prof Berg’s slideshows\n\n#define TRIGGER_PIN 9  // pin for sensor\n#define ECHO_PIN 10    // pin for sensor\n#include <Servo.h>\n#include <NewPing.h>      // sensor library\n#define MAX_DISTANCE 300\n\nNewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE);  // sonar with the following parameters\nServo myservo;  // create servo object to control a servo\n\nvoid setup() {\n  myservo.attach(5);   // attaches the servo on pin 5 to the servo object\n  Serial.begin(9600);  // for serial monitor\n}\n\nvoid loop() {\n  int distance_0 = 0;// initialize the distance at 0 first\n  int distance_90 = 0;\n  int distance_180 = 0;\n\n  for (int i = 0; i <= 180; i = i + 90) { // this is our first scan thru from 0-180\n    myservo.write(i); // this tells the servo to go to this position \"i\"\n    delay(220);\n    int target = sonar.ping_cm();// this is where we store our distnace from the sensor\n    if (target == 0) target = 300;   //this ensures that its actually detecting no object\n\n    if (i == 0) distance_0 = target;\n    else if (i == 90) distance_90 = target;\n    else if (i == 180) distance_180 = target;\n  }\n\n  bool open_0   = (distance_0 > 30);   // this is saying i am open (no object) if my distance stored at that angle is greater than 30cm\n  bool open_90  = (distance_90 > 30);\n  bool open_180 = (distance_180 > 30);\n\n  if (open_0 && open_90 && open_180) {\n    Serial.println(\"open space\");\n  }\n  else if (!open_0 && !open_90 && !open_180) {\n    Serial.println(\"Dead end\");\n  }\n  else if (!open_0 && open_90 && !open_180) {\n    Serial.println(\"corridor\");\n  }\n  else if (open_0 && !open_90 && open_180) {\n    Serial.println(\"wall ahead\");\n  }\n  else if (open_0 && !open_90 && !open_180) {\n    Serial.println(\"left corner\");\n  }\n  else if (!open_0 && !open_90 && open_180) {\n    Serial.println(\"right corner\");\n  }\n  else if(!open_180&& open_90&&open_0) {\n    Serial.println(\"left wall\");\n  }\n  else if(open_180&& open_90&&!open_0){\n    Serial.println(\"right wall\");\n  }\n\n  for (int i = 180; i >= 0; i = i - 90) {// second run thru\n    myservo.write(i);\n    delay(220);\n  }\n}\n"
        },
        {
          "heading": "Finding an object",
          "body": "Pressing a button starts a sweep in 20° increments. The controller remembers the first angle with a valid reading under 30 cm and returns to that angle. The LED changes from red to green when the sensor holds its position.",
          "images": [],
          "video": "MgduP-ds7ds",
          "filename": "object-search.ino",
          "code": "#include <Servo.h>\n// sources: In class assignments and Prof Berg’s slideshows\n#define butt 12\n#define redled 2  // ledppin\n#define greenled 3\n#define blueled 4\n#define TRIGGER_PIN 9                                //pin for sensor\n#define ECHO_PIN 10                                  //pin for sensor\n#define buzz 11                                      //buzzer pin\n#include <NewPing.h>                                 // sensor library\n#define MAX_DISTANCE 157                             // in inches\nNewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE);  // sonar with the following parameters\nServo myservo; // create servo object to control a servo\n\nvoid setup() {\n  pinMode(butt, INPUT_PULLUP);\n  pinMode(redled, OUTPUT);  // leds are ouput\n  pinMode(greenled, OUTPUT);\n  pinMode(blueled, OUTPUT);\n  myservo.attach(5);  // attaches the servo on pin 5 to the servo object\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int butt_read = digitalRead(butt);\n  bool found = false;\n  int angle;// to store out position\n\n  if (butt_read == LOW) {// if button is pressed\n\n    for (int i = 0; i <= 180; i = i + 20) {  // this is our first scan thru from 0-180\n      myservo.write(i);                      // this tells the servo to go to this position \"i\"\n      delay(220);\n      int target = sonar.ping_cm();  // this is where we store our distnace from the sensor\n\n      if (target == 0) target = 300;  //this ensures that its actually detecting no object\n      if (target < 30) {\n        if (!found) {// if we have nnot found an object\n          found = true;\n          angle = i;}}// this is where our angle is\n\n      else {  //tracking mode\n        digitalWrite(greenled, LOW);\n        digitalWrite(redled, HIGH);\n      }\n    }\n    if (found) {\n      digitalWrite(greenled, HIGH);\n      digitalWrite(redled, LOW);\n      myservo.write(angle);// keep my servo at this position if found\n      delay(500);\n      while (true);}\n\n    for (int i = 180; i >= 0; i = i - 20) {  // second run thru\n      myservo.write(i);\n      delay(220);\n      int target = sonar.ping_cm();   // this is where we store our distnace from the sensor\n      if (target == 0) target = 300;  //this ensures that its actually detecting no object\n      if (target < 30) {\n        if (!found) {\n          found = true;\n          angle = i;\n\n      } else {\n        digitalWrite(greenled, LOW);\n        digitalWrite(redled, HIGH);\n      }\n    }\n    if (found) {\n      digitalWrite(greenled, HIGH);\n      digitalWrite(redled, LOW);\n      myservo.write(angle);\n      delay(500);\n      while (true);\n\n    }\n  }\n\n}\n//button=0;\n}\n"
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": ""
    },
    {
      "id": "foam-recycling",
      "title": "Mechanical Recycling of PU Foam",
      "category": "Materials",
      "tools": "Polymer processing, FDM, compression testing",
      "setting": "Research · Advanced Materials and Manufacturing Lab",
      "summary": "We studied whether polyurethane foam from discarded mattresses could become a useful material for footwear.",
      "cover": "media/foam.png",
      "alt": "The processing and testing routes from mattress foam to a footwear prototype.",
      "crop": "contain",
      "sections": [
        {
          "heading": "Two routes from the same waste stream",
          "body": "The project explored separate routes for midsoles and outsoles. One route used filament extrusion and 3D printing, while the other used compounded material for an outsole. Each part of a shoe places different demands on the material.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "My work in the lab",
          "body": "I worked on polymer filament fabrication, printed compression specimens, and characterized TPU–PU composites with a universal testing machine. I used Excel to turn the test data into stress–strain curves. Those curves let us compare how the specimens responded under compression.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Research output",
          "body": "The team described the work in “Valorization of Mattress Waste into Polyurethane-Based Composites for Footwear Midsoles and Outsoles,” a manuscript submitted to the Journal of Thermoplastic Composite Materials.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": ""
    },
    {
      "id": "truss-analysis",
      "title": "2D Truss Analysis",
      "category": "Simulation",
      "tools": "MATLAB, direct stiffness method",
      "setting": "Team project · ME 445",
      "summary": "I wrote a MATLAB program to calculate joint movement and member stresses in a three-member truss, then verified the solution by hand.",
      "cover": "media/truss.jpg",
      "alt": "Three pin-jointed members meeting at a loaded node.",
      "crop": "contain",
      "sections": [
        {
          "heading": "A load at an angle",
          "body": "I proposed a 17,000 lbf load acting 30° above the horizontal. With the far ends of the three members fixed, only the horizontal and vertical displacements at the central joint were unknown.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Assembling the stiffness matrix",
          "body": "I transformed each element’s stiffness into global coordinates and assembled an 8 × 8 matrix. Applying the support conditions reduced the solve to two free degrees of freedom. I then projected the joint motion onto each member to find axial stress.",
          "images": [
            {
              "src": "media/calculations.jpg",
              "alt": "My hand calculations for the individual element stiffness matrices."
            },
            {
              "src": "media/matrix.jpg",
              "alt": "Assembly and reduction of the global stiffness matrix."
            }
          ],
          "video": "",
          "filename": "truss-analysis.m",
          "code": "%% Given\nE=15*10^6;% psi\nA= 4;%in^2\nF=17000;%lbf\nL1=15;%feet\nL2=15;%feet\nL3=L1*cosd(45); %feet\ntheta_f=30;%degrees\n%% Preprocessing\n% created our element matrix: [element#,start_node, end_node]\nelements= [1 1 2;\n      2 1 3;\n      3 1 4];\n\nnum_nodes=4; %assign number of nodes for ease\n\nnum_elements=size(elements,1);%size(which_array, 1=row & 2=column)\n\nL=[L1*12, L2*12, L3*12];% length (in inches) matrix for ease of access\n\ntheta=[135, 45, 0];%angle of each of our element in order\n\n%% Assemble Global Stiffness Matrix for each Element\n\n%create a cell array to store our stiffness matrix for each element\n%the size is num_elements(3) by 1\nk_global_all=cell(num_elements,1);\n\nfor e=1:num_elements\n\n  s_node=elements(e,2); %starting node\n  e_node=elements(e,3);\n  k_x=((A*E)/L(e))*[cosd(theta(e))^2 cosd(theta(e))*sind(theta(e)) -cosd(theta(e))^2 -cosd(theta(e))*sind(theta(e));\n     cosd(theta(e))*sind(theta(e)) sind(theta(e))^2 -cosd(theta(e))*sind(theta(e)) -sind(theta(e))^2;\n     -cosd(theta(e))^2 -cosd(theta(e))*sind(theta(e)) cosd(theta(e))^2 cosd(theta(e))*sind(theta(e));\n     -cosd(theta(e))*sind(theta(e)) -sind(theta(e))^2 cosd(theta(e))*sind(theta(e)) sind(theta(e))^2];\n  k_global_all{e}=k_x; %assigns this stiffness matrix to that slot\n  fprintf('Global stiffness matrix for element %d, from node %d to node %d: \\n',e,s_node,e_node);\n  disp(k_global_all{e});\nend\n\n%% Assemble Master Stiffness Matrix for Entire Structure\n\n%coordinate matrix for each element (the row) corresponding with their position on the\n%master matrix\ncoordinates=[1 2 3 4;\n        1 2 5 6;\n        1 2 7 8];\n\nK_global=zeros(8,8);%create our empty master matrix to populate\n\nfor e=1:num_elements\n   nsx =coordinates(e,1); %starting node at x dof\n   nsy=coordinates(e,2);\n   nex=coordinates(e,3); %ending node at x dof\n   ney=coordinates(e,4);\n   k_mat=k_global_all{e}; %extract my stiffness matrix for that element\n\n  K_global(nsx,nsx)= K_global(nsx,nsx)+k_mat(1,1);\n  K_global(nsx, nsy) = K_global(nsx, nsy) + k_mat(1,2);\n  K_global(nsx, nex) = K_global(nsx, nex) + k_mat(1,3);\n  K_global(nsx, ney) = K_global(nsx, ney) + k_mat(1,4);\n\n  K_global(nsy,nsx)= K_global(nsy,nsx)+k_mat(2,1);\n  K_global(nsy, nsy) = K_global(nsy, nsy) + k_mat(2,2);\n  K_global(nsy, nex) = K_global(nsy, nex) + k_mat(2,3);\n\n  K_global(nsy, ney) = K_global(nsy, ney) + k_mat(2,4);\n\n  K_global(nex,nsx)= K_global(nex,nsx)+k_mat(3,1);\n  K_global(nex, nsy) = K_global(nex, nsy) + k_mat(3,2);\n  K_global(nex, nex) = K_global(nex, nex) + k_mat(3,3);\n  K_global(nex, ney) = K_global(nex, ney) + k_mat(3,4);\n\n  K_global(ney,nsx)= K_global(ney,nsx)+k_mat(4,1);\n  K_global(ney, nsy) = K_global(ney, nsy) + k_mat(4,2);\n  K_global(ney, nex) = K_global(ney, nex) + k_mat(4,3);\n  K_global(ney, ney) = K_global(ney, ney) + k_mat(4,4);\nend\n\nfprintf('The Master Stiffness Matrix for whole structure:\\n')\ndisp(K_global)\n\n%% Boundary Conditions\nF_external=zeros(8,1);%create empty load matrix\nF_external(1)=F*cosd(theta_f);% load at index 1 (F1x)\nF_external(2)=F*sind(theta_f);% load at index 2 (F2x)\n\n%Nodes 2 3 4 are fixed, Node 1 is free\n\nfixed_nodes= [2 3 4];\nfixed_dofs=sort([2*fixed_nodes-1, 2*fixed_nodes]);\n%this formula in the bracket allows us to point to the indices in the\n%vector corresponding to the x and y DOF of that node\n\nall_dofs = linspace(1,8,8);\nfree_dofs = setdiff(all_dofs, fixed_dofs);\n%free_dofs will point to these indices in the array that are free\n%in this case its index 1 and 2 which corresponds to d1x and d1y\n\n%% Solve the System\n\n%create empty array of displacement vector\nu=zeros(8,1);\n\nu(free_dofs) = K_global(free_dofs, free_dofs) \\ F_external(free_dofs);\n%we tell matlab to only look at these index as the others are removed from matrix\n%multiplication\n\nfprintf('The displacement at node 1 are d1x=%d in and d1y=%d in', u(1),u(2));\n\n%% Stresses in Each Element\n\n%create a place to store our stresses\nstress_box=zeros(num_elements,1);\n\nfor e=1:num_elements\n   nsx =coordinates(e,1);%starting node at x dof\n   nsy=coordinates(e,2);\n   nex=coordinates(e,3);%ending node at x dof\n   ney=coordinates(e,4);\n   stress=E/L(e)*[-cosd(theta(e)) -sind(theta(e)) cosd(theta(e)) sind(theta(e))]*u([nsx, nsy, nex,ney]);\n   stress_box(e)=stress;%store finished loop in each index in our stress vector\n\n  fprintf('the stress in element %d is %d psi\\n',e,stress )\nend\n\n%% Verification\n\n%% At node 1, the sum of the forces in the x and y direction should be 0:\n%x direction\n%Fpx+F3+F2x+F1x\n\nx_sum=F_external(1)+stress_box(3)*A+stress_box(2)*A*cosd(45)+stress_box(1)*A*cosd(135)\n\n%y direction\n%%Fpy+F2y+F1y\n\ny_sum=F_external(2)+stress_box(2)*A*sind(45)+stress_box(1)*A*sind(135)\n\n%these values are essentially 0\n"
        },
        {
          "heading": "Why the joint moved at 54°",
          "body": "The horizontal member adds stiffness along x. Even though the force points 30° above horizontal, the joint moved 0.0183 in horizontally and 0.0255 in vertically, giving a resultant of 0.0314 in at about 54°. All three members were in compression. I checked force balance in both directions and compared my solution with my teammates’ work.",
          "images": [
            {
              "src": "media/hand-check.jpg",
              "alt": "Hand check of the member stresses and joint equilibrium."
            }
          ],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Model limits",
          "body": "The analysis assumes small displacements, linear elasticity, and axial loading. Without a cross-sectional shape we could not check buckling, which matters most for the long, heavily loaded second member.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "files/truss-analysis.pdf",
      "reportLabel": "Project report",
      "status": ""
    },
    {
      "id": "heat-conduction",
      "title": "2D Heat Conduction",
      "category": "Heat transfer",
      "tools": "MATLAB, finite differences",
      "setting": "Team project · Heat transfer",
      "summary": "Our team modeled how temperature varies across a hot plate during warm-up and at steady state.",
      "cover": "media/nodes.png",
      "alt": "The 72-node hot plate grid grouped by boundary condition.",
      "crop": "nodes",
      "sections": [
        {
          "heading": "Nine types of nodes",
          "body": "The plate has 72 nodes, but many share the same neighbors and boundary conditions. We grouped them into nine types and wrote one energy balance for each. That made it easier to check the corner, edge, interior, and insulated-boundary equations.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        },
        {
          "heading": "Solving for steady state",
          "body": "We built the coefficient matrix from its nonzero diagonals, solved for the nodal temperatures in MATLAB, and reshaped the result into a 3 × 24 array for a contour plot. The Biot number in the boundary equations relates convection at the surface to conduction through the material.",
          "images": [],
          "video": "",
          "filename": "hot-plate.m",
          "code": "clc % clears command window\nclear % clears workspace\nclose all; % closes all active figures\n% Constants\nk = 238; % W/(m*K)\nh = 10.45; % W/(m^2*K)\nqgen = 10000; % W/m^3\nT_inf = 298.15; % K\nT_inital = 298.15; % K\ndx = 0.0127; % m\nW = 1; % width is 1m\n% Define Biot number\nBi = h*dx/k;\n% Define constants to make matrix A cleaner and minimize chances of errors\na = (-2-2*Bi); %diag node 1\nb = (-2-Bi); %diag nodes 2-25\nc = (-2-Bi); %diag node 49\nd = (-2-0.5*Bi); %diag node 50\ne = Bi*T_inf; %all RHS terms are made of scaled e and f constants, see below\nf = (qgen*(dx*dx)/k); %note this is the version with k, not 2k, in denom.\nrhs_a = -2*e - 0.5*f; %Right hand side, node 1\nrhs_b = -e - 0.5*f; %RHS nodes 2-25\nrhs_c = -f; %RHS nodes 26-48, 51-71\nrhs_d = -e - 0.5*f; %RHS node 49\nrhs_e = -0.5*e - 0.5*f; %RHS node 50\nrhs_f = -0.5*f; %RHS node 72\n% Build row vectors that correspond to the non-zero diagonals of A.\nmaindiag = [a b*ones(1,24) -4*ones(1,23) c d -4*ones(1,21) -2];\ndiag1 = [1 0.5*ones(1,22) 0 0.5 ones(1,22) 0 1 0.5 ones(1,21)];\ndiagminus1 = [0.5*ones(1,22) 1 0 ones(1,22) 2 0 0.5 ones(1,22)];\ndiagplus24 = [ones(1,24) 0.5 ones(1,23)];\ndiagminus24 = [ones(1,26) 2*ones(1,21) 1];\n% Build the matrix A using DIAG\nA = diag(maindiag) + diag(diag1,1) + diag(diagminus1,-1)...\n   + diag(diagplus24,24) + diag(diagminus24,-24);\n%writematrix(A, 'testdata.xlsx'); %gives excel file of what matrix you\n%built in A\n% Build the RHS vector C (contains info about convection and heat\n% generation)\nC = [rhs_a rhs_b*ones(1,24) rhs_c*ones(1,24) rhs_d rhs_e rhs_c*ones(1,21)]';\n% Solve the system using MLDIVIDE\nT = A \\ C\nTplot = zeros(3,24);\nTplot(1,:) = T(1:24); %row 1 is nodes 1-24\nTplot(2,:) = T(25:48); %row 2, nodes 25-48\nTplot(3,:) = T(49:72); %row 3, nodes 49-72\nX = 1:24; % mm\nY = 1:3; % mm\nfigure(1)\ncontourf(X,Y,Tplot)\n%set(gca,'YDir','reverse')\naxis equal\nxlabel('x (mm)')\nylabel('y (mm)')\nc = colorbar;\nc.Label.String = 'Temperature (K)'\n"
        },
        {
          "heading": "Following the warm-up",
          "body": "The transient model tracks temperature as a function of time. Viewing successive temperature fields shows how heat spreads across the plate before it approaches the steady-state distribution.",
          "images": [],
          "video": "",
          "filename": "",
          "code": ""
        }
      ],
      "report": "",
      "reportLabel": "Project report",
      "status": ""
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
