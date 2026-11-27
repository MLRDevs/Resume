// Alex Miller
// Title with horizontal bars


export default function BarTitle({ title }: { title:string }) {

    return (
        <div className="p-2 m-2 text-2xl font-bold rounded-xl bg-black text-neon-green flex flex-col justify-center items-center font-shareTech">
            {title}
        </div>
    )
}


