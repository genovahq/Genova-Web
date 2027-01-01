import type { TeamMember } from "@/lib/data/team";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w) && w !== "Jr")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/**
 * 4:5 portrait frame. Shows the photo when `member.photo` is set, otherwise a
 * branded placeholder (monogram on the brand gradient), same size either way.
 * Plain <img>, like the rest of the site's images.
 */
export function TeamPortrait({ member }: { member: TeamMember }) {
  return (
    <div className="team-photo">
      {member.photo ? (
        <img src={member.photo} alt={member.alt} width={800} height={1000} loading="lazy" />
      ) : (
        <div className="team-photo-ph" role="img" aria-label={member.alt}>
          <span aria-hidden="true">{initials(member.name)}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Team tile: full-bleed 4:5 portrait with the name and title laid over a dark
 * fade at the bottom. The photo zooms in slightly on hover (CSS, .team-tile).
 */
export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <figure className="team-tile" data-anim="card">
      <TeamPortrait member={member} />
      <figcaption className="team-info">
        <h3>{member.name}</h3>
        <span>{member.title}</span>
      </figcaption>
    </figure>
  );
}
