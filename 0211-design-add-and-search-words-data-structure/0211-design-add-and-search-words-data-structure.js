
var WordDictionary = function() {
    this.root = {
        children: {},
        isEnd: false,
    }
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {
    let node = this.root;

    for(const char of word){
        if(!node.children[char]){
            node.children[char] = {
                children: {},
                isEnd: false,
            }
        }

        node = node.children[char];
    }

    node.isEnd = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {
    function dfs(node, index){
        if(index === word.length){
            return node.isEnd;
        }

        const char = word[index];

        if(char === '.'){
            for(const child of Object.values(node.children)){
                if(dfs(child, index + 1)){
                    return true;
                }
            }
            return false;
        }else{
            if(!node.children[char]){
                return false;
            }

            return dfs(node.children[char], index + 1);
        }
    }

    return dfs(this.root, 0);
};

/** 
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */