import React, {Component} from 'react'
class Constru extends Component {
    constructor() {
        super();
        this.state = {
            name: "Devesh Singh"
        }
    }
    render() {
        return(
            <>
            <h2>Constructor-Life Cycle Method</h2>
            <h3>Hello,{this.state.name}</h3>
            </>
        )
    }
}
export default Constru