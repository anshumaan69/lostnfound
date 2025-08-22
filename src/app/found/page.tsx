import React from 'react';

const FoundItemReportPage = () => {
  return (
    <div className="flex justify-center p-8 min-h-screen">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-md border p-6">
        <legend className="fieldset-legend text-xl font-bold">Report a Found Item</legend>

        <div className="flex flex-col gap-4 mt-4">
          <label className="label">
            Item Name
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Wallet, Phone, Keys..."
            />
          </label>

          <label className="label">
            Description
            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Color, brand, distinguishing features..."
            />
          </label>


          
          <input type="file" className="file-input" />

          <label className="label">
            Location Found
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Park, Bus, Office..."
            />
          </label>

          <label className="label">
            Date Found
            <input
              type="date"
              className="input input-bordered w-full"
            />
          </label>

          <label className="label">
            Where to Return the Item
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Address, office, lost & found counter..."
            />
          </label>

          <label className="label">
            Your Contact Information
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Email or Phone"
            />
          </label>

          <button className="btn btn-primary mt-4">Submit Report</button>
        </div>
      </fieldset>
    </div>
  );
};

export default FoundItemReportPage;
