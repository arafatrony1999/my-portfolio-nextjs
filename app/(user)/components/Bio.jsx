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
                                
                                <p className='d-block py-3'>
                                    {/* I'm <strong>Arafat Rony,</strong> a tech enthusiast with expertise in a range of front-end and back-end technologies. I have experience designing, developing, and maintaining small and enterprise-level applications using various development tools and languages to meet the unique project requirements. I have worked on a variety of projects, including web banking, social projects, multivendor e-commerce, LMS, affiliate blogs, startups, SAAS solutions, and web apps. I'm here to empower each other to create a better future whether you're searching for long-term sustainability, performance, security, or influence. */}
                                    Hi, I’m <strong>Arafat Rony,</strong> — a full-time banker and a passionate part-time full-stack web developer. While I spend my days navigating the world of finance, I dedicate my off-hours to exploring my long-time hobby: building powerful, user-centric digital experiences.

                                    With expertise in both front-end and back-end technologies, I design, develop, and maintain everything from small tools to enterprise-level applications. My work spans a wide range of industries and platforms, including web banking systems, social projects, multivendor e-commerce, LMS platforms, affiliate blogs, startups, SaaS solutions, and web apps.

                                    Whether you're focused on long-term sustainability, performance, security, or impact, I’m here to collaborate and empower innovation—one line of code at a time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Bio