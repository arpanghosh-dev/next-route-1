export default function UsersLayout({
  children,
  modal,
  team
}: {
  children: React.ReactNode
  modal: React.ReactNode
  team: React.ReactNode
}) {
  return (
    <div className="flex gap-4">
      <div className="flex w-2/3"> {/* Takes 2/3 of width */}
        {children}
        {modal}
      </div>
      <div className="w-1/3"> {/* Takes 1/3 of width */}
        {team}
      </div>
    </div>
  )
}
