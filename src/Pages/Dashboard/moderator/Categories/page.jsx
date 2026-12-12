import React from 'react'
import ModeratorCategoriesTable from '../../../../Components/Templates/Dashboard/templates/moderator/categories/ModeratorCategoriesTable'
import ModeratorSubCategoriesTable from '../../../../Components/Templates/Dashboard/templates/moderator/categories/ModeratorSubCategoriesTable'
import PageLabel from '../../../../Components/Templates/Dashboard/common/PageLabel'

function ModeratorCategories() {
    return (
        <div className="space-y-10">
            <PageLabel label="مدیریت دسته بندی های فروشگاه" />
            <ModeratorCategoriesTable />
            <ModeratorSubCategoriesTable/>
        </div>
    )
}

export default ModeratorCategories