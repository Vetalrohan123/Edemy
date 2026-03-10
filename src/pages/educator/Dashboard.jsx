import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets, dummyDashboardData } from '../../assets/assets'
import Loading from '../../components/students/Loading'

const Dashboard = () => {
  const { currency } = useContext(AppContext)
  const [dashboardData, setDashboardData] = useState(null)

  const fetchDashboardData = async () => {
    setDashboardData(dummyDashboardData)
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  return dashboardData ? (
    <div className="min-h-screen flex flex-col md:p-8 p-4 pt-8 pb-0">
      {/* Dashboard Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Enrollments */}
        <div className="flex items-center gap-4 shadow-md border border-blue-500 p-5 rounded-xl bg-white">
          <img src={assets.patients_icon} alt="enrolled students" className="w-10 h-10" />
          <div>
            <p className="text-2xl font-semibold text-gray-700">{dashboardData.enrolledStudentsData.length}</p>
            <p className="text-base text-gray-500">Total Enrollments</p>
          </div>
        </div>

        {/* Total Courses */}
        <div className="flex items-center gap-4 shadow-md border border-blue-500 p-5 rounded-xl bg-white">
          <img src={assets.appointments_icon} alt="courses" className="w-10 h-10" />
          <div>
            <p className="text-2xl font-semibold text-gray-700">{dashboardData.totalCourses}</p>
            <p className="text-base text-gray-500">Total Courses</p>
          </div>
        </div>

        {/* Total Earnings */}
        <div className="flex items-center gap-4 shadow-md border border-blue-500 p-5 rounded-xl bg-white">
          <img src={assets.earning_icon} alt="earnings" className="w-10 h-10" />
          <div>
            <p className="text-2xl font-semibold text-gray-700">
              {currency}
              {dashboardData.totalEarnings}
            </p>
            <p className="text-base text-gray-500">Total Earnings</p>
          </div>
        </div>
      </div>
      <div className='mt-10 w-full max-w-5xl'>
      <h2 className='pb-4 text-lg font-medium '>Latest Enrollments</h2>
      <div className='flex flex-col items-center max-w-4xl w-full overflow-hidden
      rounded-md bg-white border border-gray-500/20'>
      <table className='table-fixed md:table-auto w-full overflow-hidden'>
        <thead className='text-gray-900 border-b border-gray-500/20 text-sm text-left'>
        <tr>
          <th className='px-4 py-3 font-semibold text-center hidden sm:table-cell'>#</th>
          <th className='px-4 py-3 font-semibold'>Student Name</th>
          <th className='px-4 py-3 font-semibold'>Course Title</th>
        </tr>
        </thead>
        <tbody className='text-sm txt-gray-500'>
          {dashboardData.enrolledStudentsData.map((item, index)=> {
            return (
            <tr key={index} className='border-b border-gray-500/20'>
              <td className='px-4 py-3 text-center hidden sm:table-cell'>
                {index + 1}
              </td>
              <td className='md:px-4 px-2 py-3 flex items-center space-x-3'>
                <img src={item.student.imageUrl} alt="Profie" className='w-9 h-9 rounded-full' />
                <span className='truncate'>{item.student.name}</span>
              </td>
              <td className='py-4 py-3'>{item.courseTitle}
              </td>
            </tr>
          )
          })}
        </tbody>
      </table>

      </div>
      </div>
    </div>
  ) : (
    <Loading />
  )
}

export default Dashboard
