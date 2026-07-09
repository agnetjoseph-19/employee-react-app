import React from 'react'
import NavigationBar from './NavigationBar'

const DeleteEmployee = () => {
  return (
    <div>
        <NavigationBar />
<div className="container">
    <div className="row">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <label for="" class="form-label">Emp Name</label>
                    <input type="text" class="form-control"></input>
                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <submit class="btn btn-info">DELETE</submit>

                </div>
            </div>
        </div>
    </div>
</div>

    </div>
  )
}

export default DeleteEmployee