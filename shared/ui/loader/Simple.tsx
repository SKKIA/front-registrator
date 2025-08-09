import React from "react";

export default function SimpleLoader(settings: { width: number, height: number }) {
	return <div className="animate-spin rounded-full border-t-2 border-b-2 border-main" style={settings}></div>
}