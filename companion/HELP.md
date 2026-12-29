# Sony Professional Video Monitor

Controls Sony professional video monitors over the network. These models are supported:

- BVM-E171 and BVM-E251
- BVM-X300
- PVM-X550
- PVM-A170 and PVM-A250
- LMD-A170, LMD-A220 and LMD-A240

## Setup

1. In the menu of the monitor, set the connection between main unit and controller to **LAN**, and set the IP address and Monitor ID.
2. In Companion, enter the same address and Monitor ID. The port is 53484 by default.
   For a monitor that is set to **Peer to Peer**, the address is 192.168.0.1 and the Monitor ID is 0.
3. Choose the type of monitor to see only the actions that it supports.

## Actions

- Select the input, on BVM-X, PVM-X, PVM-A and LMD-A models
- Turn functions on or off, such as power, markers, Blue Only and timecode
- Press a menu or number button. There are ready-made buttons for these.
- **Status** requests information, which is then shown in a variable

BVM-X and PVM-X models can assign other functions to their number buttons, which the input actions use.
The input actions expect the factory settings.

## Variables

- `model` and `sigformat`: the model and the input signal format, which are always kept up to date
- `serial`, `version`, `optime`, `devtime` and `current`: the serial number, software version, operating hours, panel operating hours and monitor states. They are filled in by the **Status** action.

## When a command doesn't work

- The connection's log shows the reason when the monitor refuses a request.
- A monitor accepts 3 connections at the same time.
- While another device has the menu of the monitor open, the monitor refuses commands.
