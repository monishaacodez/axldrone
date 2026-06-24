"use client";

import React from "react";
import Image from "next/image";
import "./_team-strip.scss";

const TeamStrip = ({ logo, text }) => {
	return (
		<div className="team-strip">
            <div className="container">
                <div className="team-strip__rule" />
                <div className="team-strip__inner">
                    <div className="team-strip__logo">
                        <Image src={logo} alt="axldrone" width={220} height={56} priority />
                    </div>
                    <div className="team-strip__text" dangerouslySetInnerHTML={{ __html: text }} />
                </div>
                <div className="team-strip__rule" />
            </div>
		</div>
	);
};

export default TeamStrip;
