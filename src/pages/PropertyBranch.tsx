//import React from 'react'
 import { useParams, Link, Navigate } from "react-router-dom";

// IMPORT THE 2 NEW BRANCH PAGES YOU JUST MADE

import ArunaTypeA from './ArunaTypeA';
import ArunaResidencePage from './ArunaResidencePage';

function PropertyBranch() {

    

const branchComponents: Record<string, React.FC> = {
  "aruna-residence": ArunaResidencePage, // matches dropdown id
  "aruna-type-a": ArunaTypeA, // matches dropdown id
};


  const { branchId } = useParams();
  const BranchComponent = branchId? branchComponents[branchId] : null;

  if (!BranchComponent) return <Navigate to="/properties" />;
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <Link to="/properties" className="text-sm text-[#6B7351]">← Back to all properties</Link>
      </div>
      <BranchComponent />
    </div>
  )
}

export default PropertyBranch