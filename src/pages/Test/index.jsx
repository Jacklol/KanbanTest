import { useEffect, useRef } from 'react';


export const Test = () => {

  const ref = useRef();

  useEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    console.log(rect);
  });
  return (
    <div className='global-container'>
      <main>
        <div className='h-screen'>
          <div className='h-[500px] w-[150px] bg-[red]' >
          <div className='flex flex-col h-full gap-10 items-stretch justify-stretch relative overflow-y-scroll overflow-x-hidden'>
            <p className='h-24'>1</p><p className='h-24'>2</p><p className='h-24'>3</p><p className='h-24'>4</p><p className='h-24'>5</p>
            <p className='h-24'>1</p><p className='h-24'>2</p><p className='h-24'>3</p><p className='h-24'>4</p><p className='h-24'>5</p>
            <div ref={ref} className='border-[yellow] border-solid border-2 w-[150px] h-16 fixed top-[200px] '></div>


          </div>

          </div></div>

      </main>
    </div>
  );
};
