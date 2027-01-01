/* Simple or in depth, for lessons that have both */
export default function LevelSwitch({ id, deep }) {
  return (
    <div className="level" role="group" aria-label="Level">
      <a href={`#${id}`} aria-current={deep ? undefined : 'true'}>Simple</a>
      <a href={`#${id}/deep`} aria-current={deep ? 'true' : undefined}>In depth</a>
    </div>
  );
}
