export default function CursorOverlay({ users, editorRef }) {
  if (!editorRef?.current) return null;

  const editorRect = editorRef.current.getBoundingClientRect();

  return (
    <div className="cursor-overlay">
      {users
        .filter((u) => u.cursor && !u.isLocal)
        .map((user) => {
          const left = user.cursor.x - editorRect.left;
          const top = user.cursor.y - editorRect.top;

          return (
            <div
              key={user.clientId}
              className="remote-cursor"
              style={{
                left,
                top,
                transition: 'left 0.08s ease, top 0.08s ease',
              }}
            >
              <svg
                width="16"
                height="20"
                viewBox="0 0 16 20"
                fill="none"
                style={{ color: user.color }}
              >
                <path
                  d="M2 1L14 13H8.5L7 19L5 13H2L2 1Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
              <span
                className="cursor-label"
                style={{ backgroundColor: user.color }}
              >
                {user.name}
              </span>
            </div>
          );
        })}
    </div>
  );
}
