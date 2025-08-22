import React from 'react';

const LostItemReportPage = () => {
  return (
    <div className="flex justify-center p-8 min-h-screen">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-md border p-6">
        <legend className="fieldset-legend text-xl font-bold">Report a Lost Item</legend>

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

          

          <label className="label">
            Location Lost
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Park, Bus, Office..."
            />
          </label>

          <label className="label">
            Date Lost
            <input
              type="date"
              className="input input-bordered w-full"
            />
          </label>

          <label className="label">
            Contact Information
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

export default LostItemReportPage;
