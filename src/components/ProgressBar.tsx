import React from "react";


type ProgressbarProps = {
    subTotal: number
    threshold: number
}
export function ProgressBar(props: ProgressbarProps): React.ReactElement {

    const { subTotal, threshold } = props

    const progress = Math.min(1, subTotal / threshold) // give the percentage value
    const remainingForGift = Math.max(0, threshold - subTotal)

    return (
        <div className="progress-container">
            <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress * 100}%` }}></div>
            </div>
            {subTotal < threshold ? (
                <div className="progress-text">Add {remainingForGift} more for free gift</div>
            ) : (
                <div className="progress-text success">
                    Free Gift Unlocked
                </div>
            )}
        </div>
    )
}