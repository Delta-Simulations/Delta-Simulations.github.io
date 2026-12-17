import { type FC } from 'react'

type T_AboutStatsProviderProps = {
  downloads: JSX.Element
  yearsOfDevelopment: JSX.Element
  contributors: JSX.Element
}

export const AboutStatsProvider: FC<T_AboutStatsProviderProps> = (props: T_AboutStatsProviderProps): JSX.Element => {
  return (
    <div className="flex w-5/6 flex-col items-center justify-evenly gap-4 rounded-3xl border-2 border-yellow-500/20 bg-black/70 px-4 py-10 min-[800px]:flex-row min-[800px]:gap-0 min-[800px]:px-10">
      <div className="flex flex-col items-center w-full min-[800px]:w-1/6">
        {props.downloads}
        <div className="text-center text-slate-300">Total Downloads</div>
      </div>
      <div className="flex flex-col items-center w-full min-[800px]:w-1/6">
        {props.yearsOfDevelopment}
        <div className="text-center text-slate-300">Years of Development</div>
      </div>
      <div className="flex flex-col items-center w-full min-[800px]:w-1/6">
        {props.contributors}
        <div className="text-center text-slate-300">Contributors</div>
      </div>
    </div>
  )
}
