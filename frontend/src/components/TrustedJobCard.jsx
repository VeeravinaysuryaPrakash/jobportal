import React from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useI18n } from '@/i18n/useI18n'

const TrustedJobCard = ({job}) => {
  const { t } = useI18n();
  const openApply = () => {
    if (job?.applyUrl) {
      window.open(job.applyUrl, '_blank', 'noopener,noreferrer');
    }
  }
  return (
    <div className='p-5 rounded-xl shadow-md hover:shadow-2xl transition bg-white border border-gray-100'>
      <div className='flex items-center justify-between'>
        <Badge className='font-bold' variant="outline">{t('verifiedSources')}</Badge>
        <Badge className='text-[#F83002] font-bold' variant="ghost">{job?.jobType}</Badge>
      </div>
      <div className='flex items-center gap-2 my-2'>
        <div>
          <h1 className='font-medium text-lg'>{job?.company?.name}</h1>
          <p className='text-sm text-gray-500'>{job?.location || 'India'}</p>
        </div>
      </div>
      <div>
        <h1 className='font-bold text-lg my-2'>{job?.title}</h1>
        <p className='text-sm text-gray-600 line-clamp-3'>{job?.description}</p>
      </div>
      <div className='flex items-center gap-2 mt-4'>
        <Badge className={'text-blue-700 font-bold'} variant="ghost">{job?.position} Positions</Badge>
        <Badge className={'text-[#7209b7] font-bold'} variant="ghost">{job?.salary} LPA</Badge>
      </div>
      <div className='flex items-center gap-4 mt-4'>
        <Button onClick={openApply} className="bg-green-600 hover:bg-green-700">{t('apply')}</Button>
      </div>
    </div>
  )
}

export default TrustedJobCard
