# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Variables show the answers to the Status action. The model and the input signal format are kept up to date.
- The connection's log shows why the monitor refuses a request.
- Monitor ID 0, for a monitor that is set to Peer to Peer.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- The module waits for the monitor to answer a request before it sends the next one, as Sony's manual asks.

### Fixed

- The connection stays open. Monitors close connections that are quiet for about 30 seconds, so a button often had to be pressed twice.
- Monitor IDs from 10 to 99 reach the right monitor.
- Scan Mode "Over Mat" works.

## [1.0.2]

- Last release for Companion 2.
