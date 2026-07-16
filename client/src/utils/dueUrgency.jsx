export const getDueUrgency = (dueDate, status) => {
  if (!dueDate) return null;
  if (status === 'Completed' || status === 'Rejected') return null;

  const due = new Date(dueDate);
  if (isNaN(due)) return null;

  const now = new Date();
  const msRemaining = due.getTime() - now.getTime();
  const ONE_DAY = 24 * 60 * 60 * 1000;

  if (msRemaining < 0) return 'overdue';
  if (msRemaining <= ONE_DAY) return 'due-soon';
  return null;
};

export const DueBadge = ({ dueDate, status }) => {
  const urgency = getDueUrgency(dueDate, status);
  if (!urgency) return null;

  const styles = urgency === 'overdue'
    ? { bg: 'rgba(239,68,68,0.12)', color: '#F87171', border: 'rgba(239,68,68,0.35)', label: 'Overdue' }
    : { bg: 'rgba(245,158,11,0.12)', color: '#FBBF24', border: 'rgba(245,158,11,0.35)', label: 'Due Soon' };

  return (
    <span
      className="inline-block px-2.5 py-[3px] rounded-full text-[11px] font-semibold"
      style={{
        background: styles.bg,
        color: styles.color,
        border: `1px solid ${styles.border}`,
        fontFamily: 'Inter, sans-serif',
      }}>
      {styles.label}
    </span>
  );
};