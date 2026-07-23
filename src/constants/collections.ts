export const COLLECTIONS = {
 users:"users", sessions:"user_sessions", authTokens:"auth_tokens", children:"children", devices:"devices",
 pairingCodes:"device_pairing_codes", telemetry:"telemetry", locations:"locations", geofences:"geofences",
 geofenceStates:"geofence_states", safetyAssessments:"safety_assessments", alerts:"alerts", alertEvents:"alert_events",
 emergencyContacts:"emergency_contacts", notificationDevices:"notification_devices", notifications:"notifications",
 notificationPreferences:"notification_preferences", timeline:"child_timeline", commands:"device_commands", auditLogs:"audit_logs",
 systemSettings:"system_settings", nonces:"device_nonces", idempotency:"idempotency_records"
} as const;
