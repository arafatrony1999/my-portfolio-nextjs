import Link from 'next/link'
import Image from 'next/image';
import my from '@/public/images/my.png';

const Bio = () => {
    return (
        <>
            <div className='bio'>
                <div className="w-100">
                    <div className="bio-cover w-100 d-flex">
                        <div className="banner-content p-10 col-lg-8 col-12">
                            <h3 className='bio-title'>Hi, I am<span className='colored-text'>SAYEED ARAFAT RONY</span></h3>
                            <p className='bio-description py-3'>I am a passionate web developer with experience in building dynamic and responsive websites. I specialize in React and Next.js, and I love creating user-friendly interfaces.</p>
                            <Link href='/contacts' className='my-btn colored-btn'>Contact Me</Link>
                        </div>
                    </div>

                    <div className="my px-10">
                        <div className="d-flex">
                            <div className="my-left col-lg-4 col-12">
                                <Image className='img-fluid' height={400} width={400} src={my} alt="Arafat Rony" />
                            </div>
                            <div className="my-right col-lg-8 col-12 p-10 my-auto">
                                <h4 className='d-block'><span className='colored-text p-0 m-0'>About Me</span></h4>
                                <p className='d-block'>I am a passionate web developer with experience in building dynamic and responsive websites. I specialize in React and Next.js, and I love creating user-friendly interfaces. I am a passionate web developer with experience in building dynamic and responsive websites. I specialize in React and Next.js, and I love creating user-friendly interfaces. I am a passionate web developer with experience in building dynamic and responsive websites. I specialize in React and Next.js, and I love creating user-friendly interfaces. I am a passionate web developer with experience in building dynamic and responsive websites. I specialize in React and Next.js, and I love creating user-friendly interfaces. I am a passionate web developer with experience in building dynamic and responsive websites. I specialize in React and Next.js, and I love creating user-friendly interfaces.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Bio