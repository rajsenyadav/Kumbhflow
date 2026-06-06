const STYLES = {
  green:  'bg-green-100 text-green-800 border border-green-300',
  yellow: 'bg-yellow-100 text-yellow-800 border border-yellow-300',
  red:    'bg-red-100 text-red-800 border border-red-300',
  gray:   'bg-gray-200 text-gray-700 border border-gray-300',
  blue:   'bg-blue-100 text-blue-800 border border-blue-300',
}

export default function Badge({ tone = 'gray', children }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${STYLES[tone] || STYLES.gray}`}>
      {children}
    </span>
  )
}
