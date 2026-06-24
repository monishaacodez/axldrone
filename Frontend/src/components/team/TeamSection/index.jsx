"use client";

import React from "react";
import Image from "next/image";
import "./_team-section.scss";


const TeamSection = ({ members = [], isMainTeam = false }) => {
	const list = members;

	if (!list || list.length === 0) return null;

	return (
		<section className={`team-section  main-team-members`}>
			<div className="container">
				<div className="team-grid">
					{list.map((m, i) => (
						<article key={i} className="team-card">
							<div className="team-card__media">
								<div className="team-card__img">
									<Image
										src={m.image}
										alt={m.name}
										fill
										sizes="(min-width:1024px) 33vw, 50vw"
										className="team-card__image"
										priority={i < 3}
									/>
									<div className="team-card__overlay" aria-hidden="true"></div>
								</div>
							</div>
							<div className="team-card__info">
								<div className="team-card__role">{m.role}</div>
								<div className="team-card__name">{m.name}</div>
							</div>
							<a href={m.linkedinUrl} target="_blank" rel="noopener noreferrer" className="team-card__overlay-icon linkedinLink">
								<Image
									src={m.linkedinIcon || "/images/leadership/linkedin.svg"}
									alt="LinkedIn"
									width={44}
									height={44}
								/>
							</a>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};

export default TeamSection;