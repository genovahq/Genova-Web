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

/** Full team card for /about: photo, name, title, focus line and bio. */
export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="team-card" data-anim="card">
      <TeamPortrait member={member} />
      <div className="team-body">
        <h3>{member.name}</h3>
        <span className="team-title">{member.title}</span>
        <p className="team-focus">{member.focus}</p>
        <p className="team-bio">{member.bio}</p>
      </div>
    </article>
  );
}
