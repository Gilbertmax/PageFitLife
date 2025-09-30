import React from 'react';
import MembershipCard from './membership/MembershipCard';
import { membershipPlans } from '../data/memberships';
import FadeIn from './animations/FadeIn';

const MembershipSection = () => {
  return (
    <section id="memberships" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-12">Planes y Membresías</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-8">
          {membershipPlans.map((plan, index) => (
            <MembershipCard key={index} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;