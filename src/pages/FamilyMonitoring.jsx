import React from 'react';
import Card from '../components/Card';

const FamilyMonitoring = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        가족 원격 모니터링
      </h1>
      <Card>
        <p className="text-gray-600">
          가족 구성원이 어르신의 스마트폰 사용 패턴을 모니터링합니다.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Phase 3에서 구현 예정
        </p>
      </Card>
    </div>
  );
};

export default FamilyMonitoring;
